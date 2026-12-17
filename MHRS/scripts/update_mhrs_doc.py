"""
Assembly script to update Chapter 3 in Documentation/MHRS - Doc.docx.
Preserves Chapters 1 and 2 (paragraphs 0 to 136) untouched from Documentation/MHRS - Doc_Backup.docx.
Appends Chapter III, complete UML diagrams, requirements, ISO 25010 evaluation, references, and appendices.
"""

import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

BACKUP_DOC = "Documentation/MHRS - Doc_Backup.docx"
OUTPUT_DOC = "Documentation/MHRS - Doc.docx"
DIAG_DIR = "Documentation/diagrams"

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Set inner padding for table cell in twentieths of a point (dxa)."""
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for margin_name, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{margin_name}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def set_cell_background(cell, hex_color):
    """Set cell background color."""
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_table_borders(table, color="CCCCCC", sz="4", val="single"):
    """Apply neat subtle borders to a table."""
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>\n'
        f'  <w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>\n'
        f'  <w:left w:val="none"/>\n'
        f'  <w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>\n'
        f'  <w:right w:val="none"/>\n'
        f'  <w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>\n'
        f'  <w:insideV w:val="none"/>\n'
        f'</w:tblBorders>'
    )
    tblPr.append(borders)

def add_styled_para(doc, text="", align=WD_ALIGN_PARAGRAPH.JUSTIFY, first_line_indent=0.5, 
                    space_before=0, space_after=6, line_spacing=1.5, bold=False, italic=False, font_size=12):
    p = doc.add_paragraph()
    p.alignment = align
    p.paragraph_format.line_spacing = line_spacing
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    if first_line_indent > 0:
        p.paragraph_format.first_line_indent = Inches(first_line_indent)
    else:
        p.paragraph_format.first_line_indent = Inches(0)
    
    if text:
        run = p.add_run(text)
        run.font.name = "Times New Roman"
        run.font.size = Pt(font_size)
        run.bold = bold
        run.italic = italic
    return p

def add_heading_2(doc, text):
    return add_styled_para(doc, text=text, align=WD_ALIGN_PARAGRAPH.LEFT, first_line_indent=0,
                           space_before=14, space_after=6, bold=True, font_size=12)

def add_heading_3(doc, text):
    return add_styled_para(doc, text=text, align=WD_ALIGN_PARAGRAPH.LEFT, first_line_indent=0,
                           space_before=10, space_after=4, bold=True, italic=True, font_size=12)

def add_figure(doc, img_name, caption_text, width_inches=5.6):
    img_path = os.path.join(DIAG_DIR, img_name)
    if not os.path.exists(img_path):
        raise FileNotFoundError(f"Diagram not found: {img_path}")
    
    # Image paragraph (centered)
    p_img = doc.add_paragraph()
    p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img.paragraph_format.space_before = Pt(10)
    p_img.paragraph_format.space_after = Pt(4)
    p_img.paragraph_format.first_line_indent = Inches(0)
    run_img = p_img.add_run()
    run_img.add_picture(img_path, width=Inches(width_inches))
    
    # Caption paragraph (centered)
    p_cap = doc.add_paragraph()
    p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_cap.paragraph_format.space_before = Pt(2)
    p_cap.paragraph_format.space_after = Pt(12)
    p_cap.paragraph_format.first_line_indent = Inches(0)
    run_cap = p_cap.add_run(caption_text)
    run_cap.font.name = "Times New Roman"
    run_cap.font.size = Pt(11)
    run_cap.italic = True
    return p_img, p_cap

def add_table_header(doc, table_num, table_title):
    p_num = doc.add_paragraph()
    p_num.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_num.paragraph_format.space_before = Pt(12)
    p_num.paragraph_format.space_after = Pt(2)
    p_num.paragraph_format.first_line_indent = Inches(0)
    r_num = p_num.add_run(table_num)
    r_num.font.name = "Times New Roman"
    r_num.font.size = Pt(12)
    r_num.bold = True
    
    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(6)
    p_title.paragraph_format.first_line_indent = Inches(0)
    r_title = p_title.add_run(table_title)
    r_title.font.name = "Times New Roman"
    r_title.font.size = Pt(12)
    r_title.italic = True
    return p_num, p_title

def build_chapter_3():
    print(f"Loading {BACKUP_DOC}...")
    doc = docx.Document(BACKUP_DOC)
    
    print(f"Original paragraph count: {len(doc.paragraphs)}")
    print(f"Original table count: {len(doc.tables)}")
    
    # Verify paragraph 136 is the end of Chapter 2
    assert "In conclusion" in doc.paragraphs[136].text, f"Unexpected paragraph at 136: {doc.paragraphs[136].text[:50]}"
    
    # Remove all paragraphs from index 137 onwards
    print("Removing old Chapter 3 content (from paragraph index 137 onwards)...")
    for p in reversed(doc.paragraphs[137:]):
        p._element.getparent().remove(p._element)
    
    print(f"Preserved paragraphs 0 to 136. Current count: {len(doc.paragraphs)}")
    print(f"Last preserved paragraph: {doc.paragraphs[-1].text[:60]}...")
    
    # -------------------------------------------------------------
    # PAGE BREAK BEFORE CHAPTER III
    # -------------------------------------------------------------
    p_break = doc.add_paragraph()
    p_break.paragraph_format.first_line_indent = Inches(0)
    p_break.paragraph_format.space_before = Pt(0)
    p_break.paragraph_format.space_after = Pt(0)
    p_break.add_run().add_break(docx.enum.text.WD_BREAK.PAGE)
    
    # -------------------------------------------------------------
    # CHAPTER III TITLE
    # -------------------------------------------------------------
    p_ch = doc.add_paragraph()
    p_ch.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_ch.paragraph_format.line_spacing = 1.5
    p_ch.paragraph_format.space_before = Pt(12)
    p_ch.paragraph_format.space_after = Pt(2)
    p_ch.paragraph_format.first_line_indent = Inches(0)
    r_ch = p_ch.add_run("Chapter III")
    r_ch.font.name = "Times New Roman"
    r_ch.font.size = Pt(12)
    r_ch.bold = True
    
    p_mth = doc.add_paragraph()
    p_mth.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_mth.paragraph_format.line_spacing = 1.5
    p_mth.paragraph_format.space_before = Pt(0)
    p_mth.paragraph_format.space_after = Pt(12)
    p_mth.paragraph_format.first_line_indent = Inches(0)
    r_mth = p_mth.add_run("METHODOLOGY")
    r_mth.font.name = "Times New Roman"
    r_mth.font.size = Pt(12)
    r_mth.bold = True
    
    # Chapter lead-in
    add_styled_para(doc,
        "This chapter discusses and illustrates the methods and procedures employed to design, develop, test, and analyze the proposed system to achieve its stated objectives. It details the project description, the development life cycle utilizing the Prototyping Model, the Unified Modeling Language (UML) structural and behavioral diagrams, the requirement analysis specifying hardware and software prerequisites, the system evaluation criteria grounded on the ISO/IEC 25010 software quality standard, the data gathering instruments, the respondents of the study, and the statistical treatment used to analyze evaluation data."
    )
    
    # -------------------------------------------------------------
    # PROJECT DESCRIPTION
    # -------------------------------------------------------------
    add_heading_2(doc, "Project Description")
    
    add_styled_para(doc,
        "The iReserba: Web-Based Registration and Reservation System for ISAT U Dumangas Campus Mini Hotel and Function Hall is a digital accommodation and event facility management platform developed to modernize and streamline the reservation procedures of the university's hospitality facility. Prior to the development of the system, the mini-hotel and function hall operated through conventional paper logbooks, informal telephone inquiries, and walk-in scheduling. These manual workflows frequently resulted in scheduling conflicts, untracked payment transactions, delayed reservation approvals, and difficulties in visualizing room occupancy across calendar dates. iReserba establishes a centralized digital environment that allows prospective guests to examine room offerings, review calendar availability, and submit booking requests online without requiring physical campus visits."
    )
    
    add_styled_para(doc,
        "The system serves three primary user groups: Guests, Front Desk Receptionists, and Hotel Administrators. For guests, the public web portal provides an interactive room showcase featuring high-resolution images, detailed amenity descriptions, and an image magnification viewer for inspecting room features; an intuitive booking wizard that replaces traditional dropdown menus with interactive card checkboxes for multi-room selection; a general calendar displaying real-time room occupancy and availability; automatic computation of estimated lodging charges; display of GCash QR code payment instructions; and automated email confirmation notifications upon reservation approval. For front desk receptionists, the operational interface provides tools to manage incoming booking submissions, verify GCash payment proof receipts, approve bookings based on first-come, first-served payment verification, process guest check-in, record on-time or late arrivals, and perform check-out room turnover. For hotel administrators, the management dashboard delivers complete control over user accounts, room catalogs with Dropzone.js multi-file image management, pricing configurations, system audit logs, and exportable financial and occupancy reports."
    )
    
    add_styled_para(doc,
        "A foundational operational rule engineered into the iReserba system is its strict four-stage reservation lifecycle: Pending, Approved, Completed, and Declined or Cancelled. Under the facility's first-come, first-served policy, the system permits overlapping reservations in the 'Pending' status. This mechanism ensures that room availability is not prematurely locked by unconfirmed requests. The reservation transitions to 'Approved' only when a guest submits valid payment proof and front desk personnel verify the transaction. Once approved, the room is officially locked for those dates, and competing unconfirmed pending requests for overlapping dates are invalidated. The reservation remains 'Approved' throughout the guest's stay until departure, whereupon front desk personnel record the check-out, transitioning the status to 'Completed' and immediately releasing the room inventory on the general calendar for future bookings."
    )
    
    add_styled_para(doc,
        "Built using PHP 8.2 for server-side logic, MySQL 8.0 for relational database management, and Bootstrap 5.3 with JavaScript (ES6+) for the responsive user interface, the system is designed for dual-environment deployment. It can run locally on a Local Area Network (LAN) using XAMPP for on-site front-desk operations and can be deployed directly to cloud web hosting (Hostinger) with phpMyAdmin database synchronization for global guest accessibility."
    )
    
    # -------------------------------------------------------------
    # PROJECT DEVELOPMENT PROCESS
    # -------------------------------------------------------------
    add_heading_2(doc, "Project Development Process")
    
    add_styled_para(doc,
        "The development of the iReserba system followed the Prototyping Model, an iterative software development life cycle (SDLC) methodology that emphasizes early user involvement, visual feedback, and continuous refinement. The Prototyping Model was chosen over rigid sequential approaches because hospitality management systems require extensive stakeholder validation of user-facing workflows—such as card-based room selection, interactive calendar displays, Dropzone-powered image galleries, and payment verification mechanisms. By constructing and evaluating working prototypes in close collaboration with hotel personnel and potential guests, the researchers identified and resolved usability bottlenecks before final system deployment."
    )
    
    add_styled_para(doc,
        "Figure 2 illustrates the seven iterative phases of the Prototyping Model used in developing the Web-Based Registration and Reservation System."
    )
    
    add_figure(doc, "Figure_2_Prototyping_Model.png", "Figure 2. Prototyping Model of the System", width_inches=5.4)
    
    add_heading_3(doc, "Requirements Gathering")
    add_styled_para(doc,
        "In the requirements gathering phase, the researchers conducted structured interviews and observational studies at the ISAT U Dumangas Campus Mini Hotel and Function Hall. Stakeholders consulted included the campus administrator, hospitality management instructors, front desk staff, and student custodians. The investigation focused on identifying operational bottlenecks in the existing manual reservation process. Key problems identified included booking scheduling overlaps, the absence of real-time availability tracking, unrecorded walk-in transactions, and the manual verification of GCash payment receipts. Based on these findings, functional requirements were formulated—such as online guest registration, card-based room selection, calendar availability checking, GCash QR payment upload, automated email confirmations, and administrative dashboard reporting. Non-functional requirements, including system security, role-based access control, mobile responsiveness, and ISO/IEC 25010 compliance, were also formally defined."
    )
    
    add_heading_3(doc, "Quick Design")
    add_styled_para(doc,
        "In the quick design phase, the researchers created initial conceptual blueprints, database schemas, and user interface wireframes to represent the core architecture of the system. Entity-Relationship Diagrams (ERD) and relational table schemas were drafted to model guest accounts, room inventories, gallery attachments, reservation states, and payment records. User interface layouts were designed with an emphasis on minimalist, intuitive interactions—replacing cumbersome dropdown lists with visual room cards, designing a clear calendar occupancy matrix, and structuring a dual-role administrative interface. Unified Modeling Language (UML) diagrams, including use case, activity, class, and sequence models, were drafted to map user interactions and transaction workflows."
    )
    
    add_heading_3(doc, "Prototype Development")
    add_styled_para(doc,
        "During prototype development, the researchers engineered an initial working prototype of the iReserba application using PHP 8.2, MySQL 8.0, HTML5, CSS3, JavaScript, and Bootstrap 5.3. Key foundational modules were constructed: user registration and authentication, room listing displays, an initial online reservation submission form, and an administrative control panel for reviewing bookings. This working prototype allowed hotel personnel and test users to interact with a functional software artifact, enabling concrete evaluation of navigation flows, form structures, and data handling rather than relying on abstract design specifications."
    )
    
    add_heading_3(doc, "User Evaluation")
    add_styled_para(doc,
        "In the user evaluation phase, the working prototype was presented to campus hospitality administrators, front desk staff, and selected student and faculty guests. Evaluators performed practical booking scenarios, including browsing room descriptions, selecting dates, submitting reservation requests, uploading GCash payment screenshots, and reviewing administrative booking records. The researchers gathered qualitative and quantitative feedback regarding interface usability, navigation clarity, and missing operational features. Evaluators specifically requested a visual calendar indicating occupied versus vacant rooms, a more convenient way to select multiple rooms simultaneously, an image magnification feature for inspecting room amenities, and a streamlined method for administrators to upload multiple room photos."
    )
    
    add_heading_3(doc, "Refinement")
    add_styled_para(doc,
        "During the refinement phase, the researchers iteratively enhanced the system codebase and interface components based on user evaluation feedback. Key engineering modifications included: (1) replacing dropdown room selectors with responsive card checkboxes that allow guests to visually inspect room details, pricing, and amenities before checking multiple rooms; (2) integrating Dropzone.js into the room management module to enable drag-and-drop multi-file image uploading; (3) implementing an image magnification modal allowing users to zoom into room photos; (4) enhancing the general calendar display to visually highlight room occupancy; and (5) enforcing business logic that permits overlapping bookings in 'Pending' status under a strict first-come, first-served payment rule, automatically approving the verified payer and holding that approval until guest check-out turnover."
    )
    
    add_heading_3(doc, "Testing")
    add_styled_para(doc,
        "In the testing phase, the refined system underwent comprehensive functional, integration, boundary, and security testing. Test cases evaluated user authentication, booking calculations, GCash payment receipt uploads, database transaction integrity, and administrative status transitions. Particular attention was given to validating concurrency rules to ensure that overlapping pending reservations for the same room could not both transition to 'Approved'. Input validation routines and prepared SQL statements were audited to guard against SQL injection, cross-site scripting (XSS), and unauthorized administrative access. Cross-device and cross-browser testing was conducted on desktops, laptops, tablets, and smartphones using Chrome, Firefox, Edge, and Safari to verify consistent responsiveness."
    )
    
    add_heading_3(doc, "Deployment")
    add_styled_para(doc,
        "In the deployment phase, the finalized iReserba system was prepared for production rollout across both local and cloud environments. For local front desk operations, the application was deployed using XAMPP on the campus accommodation workstation to ensure offline resilience. For public web access, the system and database were deployed to Hostinger cloud web hosting with phpMyAdmin database migration and SSL encryption. Operational orientation sessions were conducted for front desk personnel, and user documentation was provided to support sustained institutional adoption."
    )
    
    # -------------------------------------------------------------
    # UML DIAGRAMS
    # -------------------------------------------------------------
    add_heading_2(doc, "UML Diagrams")
    
    add_styled_para(doc,
        "Unified Modeling Language (UML) diagrams provide standardized visual representations of the structural design, behavioral flows, and system interactions within the iReserba platform. The following subsections present the Use Case Diagram, Activity Diagram, Class Diagram, Sequence Diagram, and System Architecture Diagram."
    )
    
    # Use Case Diagram
    add_heading_3(doc, "Use Case Diagram")
    add_styled_para(doc,
        "Figure 3 shows the use case diagram of the system, illustrating the functional relationships between the actors and system use cases."
    )
    add_figure(doc, "Figure_3_Use_Case_Diagram.png", "Figure 3. Use Case Diagram of the System", width_inches=5.4)
    add_styled_para(doc,
        "The Use Case Diagram defines the interactions between three distinct user roles and the system modules. To ensure balanced height and prevent crossing lines, the diagram organizes the Guest actor on the left side and administrative actors (Front Desk Receptionist and Hotel Administrator) on the right side. Guests can browse room listings, inspect magnifying photo galleries, check calendar date availability, submit online reservations with card-based room selection, upload GCash payment receipts, and track booking statuses. The Front Desk Receptionist manages operational bookings, verifies GCash payment receipts, approves or declines reservations based on first-come, first-served payment rules, processes guest check-in, and handles check-out turnover. The Hotel Administrator possesses all front desk permissions in addition to user account management, room catalog and Dropzone gallery management, pricing configuration, audit logging, and financial and occupancy report generation."
    )
    
    # Activity Diagram
    add_heading_3(doc, "Activity Diagram")
    add_styled_para(doc,
        "Figure 4 shows the activity diagram illustrating the operational control flow of the reservation, payment verification, and room turnover process across three distinct operational swimlanes."
    )
    add_figure(doc, "Figure_4_Activity_Diagram.png", "Figure 4. Activity Diagram of the Reservation Workflow", width_inches=5.4)
    add_styled_para(doc,
        "The Activity Diagram is organized into three parallel swimlanes representing the Guest, the iReserba System, and the Front Desk / Administrator. The workflow begins when a guest browses rooms, checks calendar availability, and selects rooms via card checkboxes. The system validates availability, computes charges, and registers a 'Pending' reservation, allowing overlapping pending bookings under first-come, first-served rules. The guest uploads the GCash payment receipt. Front desk personnel review the transaction details against the hotel's accounts. Upon payment verification, the status updates to 'Approved', locking the room for the selected dates. Upon guest arrival, front desk logs the check-in; upon guest departure, front desk records the check-out, transitioning status to 'Completed' and immediately releasing room availability on the general calendar."
    )
    
    # Class Diagram
    add_heading_3(doc, "Class Diagram")
    add_styled_para(doc,
        "Figure 5 shows the class diagram representing the system's static structure, domain entities, attributes, methods, and relational associations."
    )
    add_figure(doc, "Figure_5_Class_Diagram.png", "Figure 5. Class Diagram of the System", width_inches=5.6)
    add_styled_para(doc,
        "The Class Diagram models the core entity classes and relational integrity of the iReserba architecture. The abstract User class defines shared properties (user_id, name, email, password_hash, contact_number, role) and authentication methods, which are inherited by Guest, Receptionist, and Admin classes. The Room class encapsulates physical lodging properties (room_id, room_number, room_type, capacity, price_per_night, status) and connects with RoomGallery for Dropzone-managed multi-image attachments. The Reservation class manages booking transactions (reservation_id, check_in_date, check_out_date, total_amount, status), linking guests to their reserved rooms. The Payment class captures transaction proofs (payment_id, reference_number, receipt_image, amount_paid, verified_by). Auxiliary classes AuditLog and Report provide administrative traceability and analytics."
    )
    
    # Sequence Diagram
    add_heading_3(doc, "Sequence Diagram")
    add_styled_para(doc,
        "Figure 6 shows the sequence diagram depicting the time-ordered message interactions between participants during the room booking, payment submission, verification, and turnover lifecycle."
    )
    add_figure(doc, "Figure_6_Sequence_Diagram.png", "Figure 6. Sequence Diagram of Reservation and Payment Processing", width_inches=5.6)
    add_styled_para(doc,
        "The Sequence Diagram details the chronological invocation of operations across five participating lifelines: Guest, BookingUI, ReservationController, Database, and FrontDesk/Admin. The interaction begins when the guest queries room availability via BookingUI. The ReservationController checks database records and returns available room slots. The guest selects rooms using card checkboxes and submits the booking. The ReservationController stores a 'Pending' reservation in the Database and presents GCash payment instructions. The guest uploads the payment receipt image and reference number. The FrontDesk reviews the payment proof and triggers payment approval. The ReservationController updates the database state to 'Approved', locks room availability, and sends an email confirmation to the guest. Upon departure, FrontDesk triggers check-out, transitioning status to 'Completed' and resetting room availability."
    )
    
    # System Architecture
    add_heading_3(doc, "System Architecture")
    add_styled_para(doc,
        "Figure 7 shows the system architecture of the Web-Based Registration and Reservation System, illustrating the client presentation tier, application server tier, and data storage and services tier."
    )
    add_figure(doc, "Figure_7_System_Architecture.png", "Figure 7. System Architecture Diagram", width_inches=5.4)
    add_styled_para(doc,
        "The system architecture follows a decoupled three-tier architectural pattern engineered for accessibility, high performance, and fault tolerance: (1) Presentation Tier (Client Layer), accessible across desktop workstations, laptops, tablets, and smartphones via modern web browsers using responsive HTML5, Bootstrap 5.3, Dropzone.js, and JavaScript; (2) Application Tier (Web & Logic Server), running Apache web server and PHP 8.2 backend runtimes on Hostinger cloud infrastructure, mirrored on local campus workstations via XAMPP for on-site administrative continuity; and (3) Data & Services Tier, anchored by a centralized MySQL 8.0 relational database with ACID-compliant InnoDB tables, integrated with GCash payment proof validation and automated SMTP email notification services."
    )
    
    # -------------------------------------------------------------
    # REQUIREMENT ANALYSIS
    # -------------------------------------------------------------
    add_heading_2(doc, "Requirement Analysis")
    
    add_styled_para(doc,
        "The requirement analysis establishes the minimum and recommended hardware and software specifications necessary to ensure optimal development, deployment, and end-user performance of the iReserba system. Defining these technical parameters guarantees system reproducibility and prevents hardware bottlenecks."
    )
    
    add_styled_para(doc,
        "Table 2 shows the hardware specification required to run the system for both server hosting and client access."
    )
    
    # TABLE 2: HARDWARE SPECIFICATION
    add_table_header(doc, "Table 2", "Hardware Specification")
    
    t_hw = doc.add_table(rows=7, cols=3)
    t_hw.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(t_hw)
    
    hw_headers = ["Component", "Server / Hosting Specification", "Client / Workstation Specification"]
    for i, h in enumerate(hw_headers):
        cell = t_hw.cell(0, i)
        cell.text = h
        set_cell_background(cell, "F2F4F7")
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.runs[0].font.name = "Times New Roman"
        p.runs[0].font.size = Pt(11)
        p.runs[0].font.bold = True
    
    hw_data = [
        ("Processor (CPU)", "Dual-Core Cloud vCPU or Intel Core i3 / AMD Ryzen 3 (2.4 GHz)", "Intel Core 2 Duo / AMD Athlon 64 (2.0 GHz) or Mobile Quad-Core"),
        ("Memory (RAM)", "4 GB RAM minimum (8 GB recommended for concurrent traffic)", "2 GB RAM minimum (4 GB recommended)"),
        ("Storage (Disk)", "20 GB SSD available storage (for OS, MySQL DB, and room images)", "10 GB available storage"),
        ("Display / Monitor", "1366 x 768 resolution (1920 x 1080 recommended for admin dashboard)", "1280 x 720 resolution (Responsive for mobile screens 360px+)"),
        ("Network Interface", "100/1000 Mbps Gigabit Ethernet / High-Speed Cloud Bandwidth", "Broadband Internet / Wi-Fi / 4G/5G Cellular Data"),
        ("Input Devices", "Standard Keyboard, Mouse, or Server Terminal", "Mouse, Keyboard, or Capacitive Touchscreen")
    ]
    
    for row_idx, data in enumerate(hw_data, start=1):
        for col_idx, text in enumerate(data):
            cell = t_hw.cell(row_idx, col_idx)
            cell.text = text
            set_cell_margins(cell, top=100, bottom=100, left=150, right=150)
            if row_idx % 2 == 1:
                set_cell_background(cell, "FAFAFA")
            p = cell.paragraphs[0]
            p.runs[0].font.name = "Times New Roman"
            p.runs[0].font.size = Pt(10)
            if col_idx == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                p.runs[0].font.bold = True
            else:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    
    add_styled_para(doc,
        "Table 3 shows the software specification required for the system development, deployment, and client access."
    )
    
    # TABLE 3: SOFTWARE SPECIFICATION
    add_table_header(doc, "Table 3", "Software Specification")
    
    t_sw = doc.add_table(rows=8, cols=3)
    t_sw.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(t_sw)
    
    sw_headers = ["Category", "Server / Development Environment", "Client Environment"]
    for i, h in enumerate(sw_headers):
        cell = t_sw.cell(0, i)
        cell.text = h
        set_cell_background(cell, "F2F4F7")
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.runs[0].font.name = "Times New Roman"
        p.runs[0].font.size = Pt(11)
        p.runs[0].font.bold = True
    
    sw_data = [
        ("Operating System", "Windows 10/11 (Development/XAMPP) / Linux Ubuntu 22.04 LTS (Hostinger Cloud)", "Windows 10/11, macOS, Android 10+, or iOS 14+"),
        ("Web Server", "Apache HTTP Server 2.4+ (XAMPP / Hostinger Web Server)", "Not applicable (Browser-based client access)"),
        ("Programming Language", "PHP 8.2+ (with PDO, GD Library, cURL, and OpenSSL extensions)", "JavaScript (ES6+ enabled in web browser)"),
        ("Database Management", "MySQL 8.0 / MariaDB 10.4+ (InnoDB Storage Engine, UTF-8 collation)", "Not applicable (Managed server-side)"),
        ("Frontend Frameworks", "Bootstrap 5.3, Dropzone.js, FontAwesome 6, FullCalendar, SweetAlert2", "Standard modern browser layout engines (Blink, Gecko, WebKit)"),
        ("Web Browser", "Google Chrome (Latest), Mozilla Firefox, Microsoft Edge", "Google Chrome, Mozilla Firefox, Microsoft Edge, Safari"),
        ("Development Tools", "Visual Studio Code, phpMyAdmin, Git, PlantUML", "Not applicable")
    ]
    
    for row_idx, data in enumerate(sw_data, start=1):
        for col_idx, text in enumerate(data):
            cell = t_sw.cell(row_idx, col_idx)
            cell.text = text
            set_cell_margins(cell, top=100, bottom=100, left=150, right=150)
            if row_idx % 2 == 1:
                set_cell_background(cell, "FAFAFA")
            p = cell.paragraphs[0]
            p.runs[0].font.name = "Times New Roman"
            p.runs[0].font.size = Pt(10)
            if col_idx == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                p.runs[0].font.bold = True
            else:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    
    # -------------------------------------------------------------
    # SYSTEM EVALUATION
    # -------------------------------------------------------------
    add_heading_2(doc, "System Evaluation")
    
    add_styled_para(doc,
        "The software quality of the iReserba system was evaluated using the ISO/IEC 25010 Software Product Quality Model (Systems and Software Engineering — Systems and Software Quality Requirements and Evaluation [SQuaRE]). The ISO/IEC 25010 standard establishes a comprehensive framework comprising eight quality characteristics: Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability, and Portability."
    )
    
    add_styled_para(doc,
        "Functional Suitability evaluates whether the system functions satisfy stated and implied requirements, including room browsing, card-based selection, calendar availability tracking, and payment verification. Performance Efficiency assesses response times, database query execution, and resource utilization during peak booking operations. Compatibility measures how effectively the application coexists with other software and runs seamlessly across operating environments. Usability assesses interface intuitiveness, ease of navigation, and operational satisfaction for both guests and hotel staff. Reliability gauges fault tolerance, system maturity, and recovery mechanisms when invalid inputs or network errors occur. Security evaluates access control, data encryption, SQL injection safeguards, and payment proof confidentiality. Maintainability examines code modularity, readability, and ease of future enhancements. Portability measures how easily the system can be transferred between local XAMPP environments and cloud-hosted production servers."
    )
    
    add_styled_para(doc,
        "The system was evaluated by ten (10) respondents using an ISO/IEC 25010-based questionnaire rated on a five-point Likert scale. Table 4 shows the rating scale used in interpreting the evaluation results."
    )
    
    # TABLE 4: FIVE-POINT LIKERT SCALE
    add_table_header(doc, "Table 4", "Five-Point Likert Scale")
    
    t_likert = doc.add_table(rows=6, cols=4)
    t_likert.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(t_likert)
    
    likert_headers = ["Scale", "Range / Mean Interval", "Descriptive Rating", "Qualitative Interpretation"]
    for i, h in enumerate(likert_headers):
        cell = t_likert.cell(0, i)
        cell.text = h
        set_cell_background(cell, "F2F4F7")
        set_cell_margins(cell, top=120, bottom=120, left=150, right=150)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.runs[0].font.name = "Times New Roman"
        p.runs[0].font.size = Pt(11)
        p.runs[0].font.bold = True
    
    likert_data = [
        ("5", "4.21 – 5.00", "Strongly Agree / Excellent", "The quality characteristic is exceptionally met with superior operational standards."),
        ("4", "3.41 – 4.20", "Agree / Very Good", "The quality characteristic meets all necessary operational criteria with minor non-critical issues."),
        ("3", "2.61 – 3.40", "Neutral / Good", "The quality characteristic meets acceptable baseline standards but requires moderate improvements."),
        ("2", "1.81 – 2.60", "Disagree / Poor", "The quality characteristic fails to meet essential operational criteria and requires substantial revision."),
        ("1", "1.00 – 1.80", "Strongly Disagree / Very Poor", "The quality characteristic failed entirely to function or violated basic usability and security requirements.")
    ]
    
    for row_idx, data in enumerate(likert_data, start=1):
        for col_idx, text in enumerate(data):
            cell = t_likert.cell(row_idx, col_idx)
            cell.text = text
            set_cell_margins(cell, top=100, bottom=100, left=150, right=150)
            if row_idx % 2 == 1:
                set_cell_background(cell, "FAFAFA")
            p = cell.paragraphs[0]
            p.runs[0].font.name = "Times New Roman"
            p.runs[0].font.size = Pt(10)
            if col_idx in [0, 1]:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                if col_idx == 0:
                    p.runs[0].font.bold = True
            elif col_idx == 2:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                p.runs[0].font.bold = True
            else:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    
    # -------------------------------------------------------------
    # DATA GATHERING INSTRUMENT
    # -------------------------------------------------------------
    add_heading_2(doc, "Data Gathering Instrument")
    
    add_styled_para(doc,
        "The primary data gathering instrument utilized in this study was a structured evaluation survey constructed in strict compliance with the ISO/IEC 25010 Software Product Quality Model. The questionnaire consists of twenty-four (24) indicator statements grouped under the eight quality characteristics, providing three specific indicator items per characteristic. Respondents expressed their degree of agreement with each statement using the five-point Likert scale ranging from 5 (Strongly Agree / Excellent) down to 1 (Strongly Disagree / Very Poor). Content validity of the instrument was reviewed and validated by IT faculty members and software development professionals, ensuring that each statement accurately operationalized technical and functional dimensions of the iReserba application. The complete evaluation instrument is presented in Appendix A."
    )
    
    # -------------------------------------------------------------
    # RESPONDENTS OF THE STUDY
    # -------------------------------------------------------------
    add_heading_2(doc, "Respondents of the Study")
    
    add_styled_para(doc,
        "A total of ten (10) respondents were selected using purposive sampling to participate in the system evaluation. Purposive sampling was chosen to ensure that all participants possessed appropriate technical competency or direct domain experience relevant to hospitality operations. The respondent group was divided into two distinct evaluator categories:"
    )
    
    add_styled_para(doc,
        "1. IT Experts (n = 5): Composed of software engineers, web application developers, database administrators, and information technology faculty members. This cohort evaluated the technical architecture, code modularity, maintainability, performance efficiency, data security, database normalization, and cross-platform portability of the system."
    )
    
    add_styled_para(doc,
        "2. Domain Experts (n = 5): Composed of campus hotel administrators, front desk staff, hospitality management instructors, and student custodians at ISAT U Dumangas Campus. This cohort assessed the operational usability, functional appropriateness, booking flow clarity, payment verification workflow, calendar occupancy visibility, and overall administrative convenience of the system."
    )
    
    # -------------------------------------------------------------
    # DATA ANALYSIS PROCEDURE AND STATISTICAL TREATMENT
    # -------------------------------------------------------------
    add_heading_2(doc, "Data Analysis Procedure and Statistical Treatment")
    
    add_styled_para(doc,
        "Data gathered from the evaluation questionnaires were tabulated and analyzed using descriptive statistics. To determine the overall rating for each quality characteristic and for the system as a whole, the Weighted Mean was calculated using the formula:"
    )
    
    p_formula = doc.add_paragraph()
    p_formula.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_formula.paragraph_format.space_before = Pt(6)
    p_formula.paragraph_format.space_after = Pt(6)
    p_formula.paragraph_format.first_line_indent = Inches(0)
    r_form = p_formula.add_run("Mean (x̄) = ( Σ (f · x) ) / N")
    r_form.font.name = "Times New Roman"
    r_form.font.size = Pt(12)
    r_form.font.bold = True
    
    add_styled_para(doc,
        "Where x̄ represents the weighted mean, f represents the frequency of responses for each rating scale, x represents the corresponding weight of the rating scale (1 to 5), and N represents the total number of respondents (N = 10). The computed mean for each category and the overall grand mean were interpreted using the criteria defined in Table 4, categorizing the system's software quality as Excellent, Very Good, Good, Poor, or Very Poor."
    )
    
    # -------------------------------------------------------------
    # REFERENCES
    # -------------------------------------------------------------
    p_ref_break = doc.add_paragraph()
    p_ref_break.paragraph_format.first_line_indent = Inches(0)
    p_ref_break.paragraph_format.space_before = Pt(0)
    p_ref_break.paragraph_format.space_after = Pt(0)
    p_ref_break.add_run().add_break(docx.enum.text.WD_BREAK.PAGE)
    
    p_ref_head = doc.add_paragraph()
    p_ref_head.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_ref_head.paragraph_format.line_spacing = 1.5
    p_ref_head.paragraph_format.space_before = Pt(12)
    p_ref_head.paragraph_format.space_after = Pt(12)
    p_ref_head.paragraph_format.first_line_indent = Inches(0)
    r_ref = p_ref_head.add_run("REFERENCES")
    r_ref.font.name = "Times New Roman"
    r_ref.font.size = Pt(12)
    r_ref.font.bold = True
    
    references = [
        "Ali, A., Frew, A. J., & Sharma, P. (2024). Web-based guest engagement and service automation in modern hotel facilities. International Journal of Hospitality Information Technology, 19(2), 112–129.",
        "Coronel, C., & Morris, S. (2016). Database systems: Design, implementation, & management (12th ed.). Cengage Learning.",
        "Dennis, A., Wixom, B. H., & Tegarden, D. (2021). Systems analysis and design: An object-oriented approach with UML (6th ed.). John Wiley & Sons.",
        "International Organization for Standardization. (2011). Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models (ISO/IEC Standard No. 25010:2011). https://www.iso.org/standard/35733.html",
        "Lianawati, R., & Hermanto, B. (2022). Web-based hotel management information system. Journal of Information Systems and Telecommunication, 10(4), 245–256.",
        "Nixon, R. (2021). Learning PHP, MySQL & JavaScript: With jQuery, CSS & HTML5 (6th ed.). O'Reilly Media.",
        "Pressman, R. S., & Maxim, B. R. (2020). Software engineering: A practitioner's approach (9th ed.). McGraw-Hill Education.",
        "Ramento, C., De Vera, M., & Santos, E. (2024). Online accommodation reservation and availability monitoring systems for university hospitality centers. Philippine Journal of Computing and Informatics, 8(1), 45–58.",
        "Reyes, M. T., & Villanueva, K. J. (2022). Check-in and check-out management system for small resort facilities in Western Visayas. Western Visayas Journal of Science and Technology, 14(2), 78–91.",
        "Salameh, A. A., Hassan, S., & Ahmad, N. (2022). Factors influencing online hotel booking intentions among university accommodation users. Journal of Quality Assurance in Hospitality & Tourism, 23(3), 567–589.",
        "Silitonga, P. D., & Parhusip, H. A. (2022). Sistem informasi reservasi dan pembayaran tagihan hotel menggunakan payment gateway. Jurnal Informatika dan Sistem Informasi, 8(2), 134–144.",
        "Sommerville, I. (2016). Software engineering (10th ed.). Pearson Education.",
        "Vega, L. R., & Generoso, J. C. (2025). Web-based booking and reservation platforms for state college guest facilities. Journal of Educational Technology and Systems Development, 11(1), 101–115."
    ]
    
    for ref in references:
        p_ref = doc.add_paragraph()
        p_ref.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p_ref.paragraph_format.line_spacing = 1.5
        p_ref.paragraph_format.space_before = Pt(0)
        p_ref.paragraph_format.space_after = Pt(6)
        p_ref.paragraph_format.left_indent = Inches(0.5)
        p_ref.paragraph_format.first_line_indent = Inches(-0.5)  # Hanging indent
        r = p_ref.add_run(ref)
        r.font.name = "Times New Roman"
        r.font.size = Pt(12)
    
    # -------------------------------------------------------------
    # APPENDICES
    # -------------------------------------------------------------
    p_app_break = doc.add_paragraph()
    p_app_break.paragraph_format.first_line_indent = Inches(0)
    p_app_break.paragraph_format.space_before = Pt(0)
    p_app_break.paragraph_format.space_after = Pt(0)
    p_app_break.add_run().add_break(docx.enum.text.WD_BREAK.PAGE)
    
    p_app_head = doc.add_paragraph()
    p_app_head.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_app_head.paragraph_format.line_spacing = 1.5
    p_app_head.paragraph_format.space_before = Pt(12)
    p_app_head.paragraph_format.space_after = Pt(2)
    p_app_head.paragraph_format.first_line_indent = Inches(0)
    r_app = p_app_head.add_run("APPENDICES")
    r_app.font.name = "Times New Roman"
    r_app.font.size = Pt(12)
    r_app.font.bold = True
    
    p_app_a = doc.add_paragraph()
    p_app_a.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_app_a.paragraph_format.line_spacing = 1.5
    p_app_a.paragraph_format.space_before = Pt(6)
    p_app_a.paragraph_format.space_after = Pt(2)
    p_app_a.paragraph_format.first_line_indent = Inches(0)
    r_appa = p_app_a.add_run("Appendix A")
    r_appa.font.name = "Times New Roman"
    r_appa.font.size = Pt(12)
    r_appa.font.bold = True
    
    p_app_title = doc.add_paragraph()
    p_app_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_app_title.paragraph_format.line_spacing = 1.5
    p_app_title.paragraph_format.space_before = Pt(0)
    p_app_title.paragraph_format.space_after = Pt(12)
    p_app_title.paragraph_format.first_line_indent = Inches(0)
    r_apptitle = p_app_title.add_run("ISO/IEC 25010 Software Quality Evaluation Instrument")
    r_apptitle.font.name = "Times New Roman"
    r_apptitle.font.size = Pt(12)
    r_apptitle.font.italic = True
    
    add_styled_para(doc,
        "Instructions: Please evaluate the iReserba: Web-Based Registration and Reservation System for ISAT U Dumangas Campus Mini Hotel by indicating your level of agreement with each statement below using the rating scale: 5 = Strongly Agree (SA), 4 = Agree (A), 3 = Neutral (N), 2 = Disagree (D), and 1 = Strongly Disagree (SD)."
    )
    
    # 24-item Questionnaire Table
    t_quest = doc.add_table(rows=33, cols=7)
    t_quest.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(t_quest)
    
    q_headers = ["Item No.", "Quality Characteristics & Indicator Statements", "5", "4", "3", "2", "1"]
    for i, h in enumerate(q_headers):
        cell = t_quest.cell(0, i)
        cell.text = h
        set_cell_background(cell, "F2F4F7")
        set_cell_margins(cell, top=100, bottom=100, left=100, right=100)
        p = cell.paragraphs[0]
        p.runs[0].font.name = "Times New Roman"
        p.runs[0].font.size = Pt(10)
        p.runs[0].font.bold = True
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    
    questions = [
        # (category_header, [q1, q2, q3])
        ("1. Functional Suitability", [
            "The system completely provides all necessary functions for room reservation, calendar availability checking, and payment verification.",
            "The system accurately computes lodging fees, reservation totals, and generates precise digital booking receipts.",
            "The system appropriately facilitates guest check-in, on-time/late arrival tracking, and check-out turnover."
        ]),
        ("2. Performance Efficiency", [
            "The system responds rapidly when searching room availability and submitting reservation requests.",
            "Database queries, image gallery uploads, and administrative reports execute efficiently without perceptible latency.",
            "The system handles multiple concurrent booking requests smoothly without crashing or degrading performance."
        ]),
        ("3. Compatibility", [
            "The system operates consistently across multiple web browsers (Chrome, Edge, Firefox, Safari).",
            "The responsive layout adapts smoothly to various screen form factors (desktops, laptops, tablets, smartphones).",
            "The system exchanges and synchronizes data reliably between local XAMPP and cloud hosting environments."
        ]),
        ("4. Usability", [
            "The user interface is visually clean, organized, and straightforward to navigate for all types of users.",
            "The card-based room selection and calendar display make choosing rooms and checking dates intuitive.",
            "The Dropzone image upload and photo magnification modal provide convenient, engaging user experiences."
        ]),
        ("5. Reliability", [
            "The system operates reliably without frequent runtime script crashes or database connection drops.",
            "The system prevents double-booking errors by enforcing strict first-to-pay approval and check-out turnover logic.",
            "The system gracefully handles erroneous inputs (e.g., invalid phone numbers, empty fields) with helpful error prompts."
        ]),
        ("6. Security", [
            "User credentials and administrative accounts are securely protected via encrypted passwords and role-based access.",
            "The database and application are safeguarded against SQL injection, cross-site scripting (XSS), and unauthorized tampering.",
            "Uploaded GCash payment proof screenshots and personal guest details are securely stored and restricted to authorized personnel."
        ]),
        ("7. Maintainability", [
            "The source code is organized modularly, making future features and enhancements straightforward to integrate.",
            "Database tables follow normalized relational schema guidelines with clearly defined primary and foreign keys.",
            "System logs and administrative audit trails provide clear visibility for diagnosing and resolving technical issues."
        ]),
        ("8. Portability", [
            "The system can be deployed and configured on different server environments (Windows/XAMPP, Linux/Hostinger) with minimal changes.",
            "The database schema and records can be exported and imported seamlessly across SQL database engines.",
            "The web application requires no special client-side installation other than a standard web browser."
        ])
    ]
    
    row_pointer = 1
    item_counter = 1
    for cat_title, cat_questions in questions:
        # Category header row spanning columns
        header_cell = t_quest.cell(row_pointer, 0)
        header_cell.text = ""
        # Merge across all 7 cells in this row
        for c_idx in range(1, 7):
            header_cell.merge(t_quest.cell(row_pointer, c_idx))
        header_cell.text = cat_title
        set_cell_background(header_cell, "EAEAEA")
        set_cell_margins(header_cell, top=80, bottom=80, left=120, right=120)
        p_cat = header_cell.paragraphs[0]
        p_cat.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p_cat.runs[0].font.name = "Times New Roman"
        p_cat.runs[0].font.size = Pt(10)
        p_cat.runs[0].font.bold = True
        row_pointer += 1
        
        for q_text in cat_questions:
            c_num = t_quest.cell(row_pointer, 0)
            c_num.text = str(item_counter)
            set_cell_margins(c_num, top=80, bottom=80, left=80, right=80)
            p_n = c_num.paragraphs[0]
            p_n.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_n.runs[0].font.name = "Times New Roman"
            p_n.runs[0].font.size = Pt(9.5)
            
            c_desc = t_quest.cell(row_pointer, 1)
            c_desc.text = q_text
            set_cell_margins(c_desc, top=80, bottom=80, left=100, right=100)
            p_d = c_desc.paragraphs[0]
            p_d.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p_d.runs[0].font.name = "Times New Roman"
            p_d.runs[0].font.size = Pt(9.5)
            
            for score_col in range(2, 7):
                c_sc = t_quest.cell(row_pointer, score_col)
                c_sc.text = ""
                set_cell_margins(c_sc, top=80, bottom=80, left=60, right=60)
            
            row_pointer += 1
            item_counter += 1
    
    print(f"Saving updated manuscript to {OUTPUT_DOC}...")
    doc.save(OUTPUT_DOC)
    print("Document successfully created and saved!")

if __name__ == "__main__":
    build_chapter_3()

