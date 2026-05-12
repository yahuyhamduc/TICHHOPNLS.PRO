
import { GeneratedNLSContent } from "../types";

declare const JSZip: any;

/**
 * Main function to process the DOCX file
 * 1. Unzips the docx
 * 2. Parses document.xml
 * 3. Injects content based on AI generation
 * 4. Zips it back
 */
export async function injectContentIntoDocx(file: File, nlsContent: GeneratedNLSContent, log: (msg: string) => void): Promise<Blob> {
  if (!JSZip) throw new Error("JSZip library not loaded");

  log("Đang giải nén cấu trúc file Word...");
  const zip = new JSZip();
  const fileData = await file.arrayBuffer();
  const loadedZip = await zip.loadAsync(fileData);

  const docXmlFile = loadedZip.file("word/document.xml");
  if (!docXmlFile) throw new Error("File word/document.xml không tồn tại.");

  let docXmlStr = await docXmlFile.async("string");
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(docXmlStr, "application/xml");
  
  // Namespace for Word
  const w = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

  log("Đang chèn nội dung vào các vị trí...");

  // 1. Insert Objectives (Mục tiêu)
  if (nlsContent.objectives_addition) {
    const objectivesPara = findParagraphByText(xmlDoc, ["Về năng lực", "Năng lực:", "2. Năng lực"]);
    if (objectivesPara) {
      log("✓ Đã tìm thấy mục Năng lực");
      
      // Find the end of this sub-section (before the next heading like "Phẩm chất" or "Thiết bị")
      let insertPoint: Node | null = objectivesPara.nextSibling;
      let current = objectivesPara.nextElementSibling;
      while (current) {
        const text = current.textContent || "";
        // If we hit "Phẩm chất", "Thiết bị" or a section starting with a number/letter
        if (text.includes("Phẩm chất") || text.includes("Thiết bị") || /^\d+\./.test(text.trim()) || /^[A-Z]\./.test(text.trim())) {
          insertPoint = current;
          break;
        }
        insertPoint = current.nextSibling;
        current = current.nextElementSibling;
      }

      const lines = nlsContent.objectives_addition.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      lines.forEach(line => {
        const newPara = createParagraphNode(xmlDoc, line, true, "FF0000");
        objectivesPara.parentNode?.insertBefore(newPara, insertPoint);
      });
    } else {
        log("⚠ Không tìm thấy mục 'Năng lực', chèn vào đầu phần Mục tiêu.");
    }
  }

  // 2. Insert Materials (Thiết bị/Học liệu)
  if (nlsContent.materials_addition) {
    const materialsPara = findParagraphByText(xmlDoc, ["Thiết bị dạy học", "Học liệu", "Chuẩn bị của giáo viên"]);
    if (materialsPara) {
      log("✓ Đã tìm thấy mục Thiết bị dạy học");
      
      // Attempt to find "Học sinh" paragraph within this section to insert after it
      let targetPara: Element = materialsPara;
      let current = materialsPara.nextElementSibling;
      while (current) {
        const text = current.textContent || "";
        if (text.toLowerCase().includes("học sinh")) {
          targetPara = current;
          break;
        }
        // Stop if we hit the next major section
        if (/^\d+\./.test(text.trim()) || text.includes("Tiến trình")) {
          break;
        }
        current = current.nextElementSibling;
      }

      const newPara = createParagraphNode(xmlDoc, "Học liệu số: " + nlsContent.materials_addition, true, "FF0000");
      targetPara.parentNode?.insertBefore(newPara, targetPara.nextSibling);
    }
  }

  // 3. Insert Activities (Targeting LEFT COLUMN specifically)
  if (nlsContent.activities_integration && nlsContent.activities_integration.length > 0) {
    let count = 0;
    for (const item of nlsContent.activities_integration) {
      const anchorPara = findParagraphByFuzzyText(xmlDoc, item.anchor_text);
      if (anchorPara) {
        // Find if this paragraph is inside a table row
        const row = getParentRow(anchorPara);
        if (row) {
          // Target the FIRST cell (Left column) of this row
          const firstCell = row.getElementsByTagNameNS(w, "tc")[0];
          if (firstCell) {
            const newPara = createParagraphNode(xmlDoc, item.content, false, "FF0000"); // red text
            
            // If the anchor is already in the first cell, insert right after it
            // Otherwise, append to the end of the first cell
            if (isDescendantOf(anchorPara, firstCell)) {
                firstCell.insertBefore(newPara, anchorPara.nextSibling);
            } else {
                firstCell.appendChild(newPara);
            }
            count++;
          }
        } else {
          // Not in a table, just insert after the anchor
          const newPara = createParagraphNode(xmlDoc, item.content, false, "FF0000");
          anchorPara.parentNode?.insertBefore(newPara, anchorPara.nextSibling);
          count++;
        }
      }
    }
    log(`✓ Đã tích hợp ${count}/${nlsContent.activities_integration.length} hoạt động vào CỘT TRÁI.`);
  }

  // 4. Append Appendix Table
  const body = xmlDoc.getElementsByTagNameNS(w, "body")[0];
  if (body) {
    log("Đang tạo bảng tổng hợp cuối bài...");
    const headerPara = createParagraphNode(xmlDoc, "PHỤ LỤC: BẢNG TỔNG HỢP MÃ NĂNG LỰC SỐ", true);
    body.appendChild(headerPara);
    
    const lines = nlsContent.appendix_table.split('\n');
    lines.forEach(line => {
      if (line.trim()) {
         body.appendChild(createParagraphNode(xmlDoc, line, false, "FF0000"));
      }
    });
  }

  // Serialize back to XML
  const serializer = new XMLSerializer();
  const newDocXmlStr = serializer.serializeToString(xmlDoc);

  // Update zip
  loadedZip.file("word/document.xml", newDocXmlStr);

  log("Đang đóng gói file Word...");
  const outBlob = await loadedZip.generateAsync({ type: "blob" });
  return outBlob;
}

/**
 * Helper to find the parent table row (<w:tr>) of an element
 */
function getParentRow(element: Element): Element | null {
  let parent = element.parentElement;
  while (parent) {
    if (parent.localName === "tr") return parent;
    parent = parent.parentElement;
  }
  return null;
}

/**
 * Helper to check if an element is a descendant of another
 */
function isDescendantOf(child: Element, parent: Element): boolean {
    let node = child.parentElement;
    while (node) {
        if (node === parent) return true;
        node = node.parentElement;
    }
    return false;
}

/**
 * Helper to find a paragraph node (<w:p>) containing specific text
 */
function findParagraphByText(xmlDoc: Document, searchPhrases: string[]): Element | null {
  const paragraphs = xmlDoc.getElementsByTagName("w:p");
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const textContent = p.textContent || "";
    for (const phrase of searchPhrases) {
      if (textContent.toLowerCase().includes(phrase.toLowerCase())) {
        return p;
      }
    }
  }
  return null;
}

/**
 * Fuzzy search for anchor text
 */
function findParagraphByFuzzyText(xmlDoc: Document, anchor: string): Element | null {
  const paragraphs = xmlDoc.getElementsByTagName("w:p");
  const cleanAnchor = anchor.trim().toLowerCase().substring(0, 30);
  
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const textContent = (p.textContent || "").trim().toLowerCase();
    if (textContent.includes(cleanAnchor)) {
      return p;
    }
  }
  return null;
}

/**
 * Creates a valid Word XML Paragraph Node
 */
function createParagraphNode(xmlDoc: Document, text: string, isBold: boolean = false, colorHex: string = "000000"): Element {
  const w = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  
  const p = xmlDoc.createElementNS(w, "w:p");
  const r = xmlDoc.createElementNS(w, "w:r");
  const rPr = xmlDoc.createElementNS(w, "w:rPr");
  
  if (isBold) {
    const b = xmlDoc.createElementNS(w, "w:b");
    rPr.appendChild(b);
  }
  
  const color = xmlDoc.createElementNS(w, "w:color");
  color.setAttribute("w:val", colorHex);
  rPr.appendChild(color);

  const t = xmlDoc.createElementNS(w, "w:t");
  t.setAttribute("xml:space", "preserve");
  t.textContent = text;

  r.appendChild(rPr);
  r.appendChild(t);
  p.appendChild(r);

  return p;
}
