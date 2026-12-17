import docx
import pypdf
import os
import sys

# Ensure UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

# 1. Inspect Capstone_Manuscript_Template_Ch1-3.docx
with open('scripts/template_structure.txt', 'w', encoding='utf-8') as f:
    if os.path.exists('Documentation/Capstone_Manuscript_Template_Ch1-3.docx'):
        doc1 = docx.Document('Documentation/Capstone_Manuscript_Template_Ch1-3.docx')
        f.write(f"Total paragraphs: {len(doc1.paragraphs)}\n")
        f.write(f"Total tables: {len(doc1.tables)}\n\n")
        for i, p in enumerate(doc1.paragraphs):
            txt = p.text.strip()
            style_name = p.style.name if p.style else 'NoStyle'
            if txt:
                f.write(f"P[{i}] ({style_name}): {txt}\n")

# 2. Inspect MHRS - Doc.docx
with open('scripts/mhrs_doc_structure.txt', 'w', encoding='utf-8') as f:
    if os.path.exists('Documentation/MHRS - Doc.docx'):
        doc2 = docx.Document('Documentation/MHRS - Doc.docx')
        f.write(f"Total paragraphs: {len(doc2.paragraphs)}\n")
        f.write(f"Total tables: {len(doc2.tables)}\n\n")
        for i, p in enumerate(doc2.paragraphs):
            txt = p.text.strip()
            style_name = p.style.name if p.style else 'NoStyle'
            if txt:
                f.write(f"P[{i}] ({style_name}): {txt}\n")

# 3. Inspect Chapter-3-Module.pdf
with open('scripts/chapter3_module_text.txt', 'w', encoding='utf-8') as f:
    if os.path.exists('Documentation/Chapter-3-Module.pdf'):
        reader = pypdf.PdfReader('Documentation/Chapter-3-Module.pdf')
        f.write(f"Total pages: {len(reader.pages)}\n\n")
        for page_idx, page in enumerate(reader.pages):
            f.write(f"\n=================== PAGE {page_idx + 1} ===================\n")
            text = page.extract_text()
            f.write(text if text else "[NO TEXT]")

print("Completed extracting structures to scripts/*.txt")

