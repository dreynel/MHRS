# -*- coding: utf-8 -*-
"""
Generate fixed, perfectly proportioned, beautiful UML diagrams for MHRS
Using python plantuml with clean typography, no cutoffs, no overlapping lines.
"""

import os
import plantuml

DIAG_DIR = "Documentation/diagrams"
os.makedirs(DIAG_DIR, exist_ok=True)

server = plantuml.PlantUML(url='http://www.plantuml.com/plantuml/img/')

def download_plantuml(puml_code, output_path):
    print(f"Fetching diagram -> {output_path}...")
    png_bytes = server.processes(puml_code)
    with open(output_path, 'wb') as f:
        f.write(png_bytes)
    print(f"Saved: {output_path} ({len(png_bytes)} bytes)")

# =========================================================================
# FIGURE 3: USE CASE DIAGRAM (Left & Right Actors, Balanced 2-Column Height)
# =========================================================================
PUML_USE_CASE = """
@startuml
left to right direction
skinparam defaultFontName "Times New Roman"
skinparam defaultFontSize 13
skinparam actorFontSize 14
skinparam actorFontStyle bold
skinparam usecaseFontSize 12
skinparam packageFontSize 14
skinparam packageFontStyle bold
skinparam arrowFontSize 11
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6

actor "Guest / Visitor" as Guest

rectangle "iReserba: Web-Based Registration and Reservation System" {
  package "Guest Public Services" {
    usecase "Browse Rooms & Amenities" as UC_Browse
    usecase "Inspect Photo Gallery (Magnifier)" as UC_Gallery
    usecase "Check Calendar Room Availability" as UC_Calendar
    usecase "Select Rooms via Interactive Cards" as UC_CardSelect
    usecase "Submit Online Reservation Request" as UC_Reserve
    usecase "Upload GCash Payment Proof" as UC_Payment
    usecase "Track Booking via Reference Code" as UC_Status
    usecase "Cancel Pending Booking Request" as UC_Cancel
  }

  package "Administrative & Staff Operations" {
    usecase "Review Pending Bookings (FCFS)" as UC_Review
    usecase "Verify GCash Receipt & Approve" as UC_Approve
    usecase "Record Check-In (On-Time / Late)" as UC_CheckIn
    usecase "Process Check-Out (Room Turnover)" as UC_CheckOut
    usecase "Manage Room Catalog & Dropzone Photos" as UC_Rooms
    usecase "Manage User & Staff Accounts" as UC_Users
    usecase "Monitor System Audit Trail" as UC_Audit
    usecase "Generate Occupancy & Revenue Reports" as UC_Reports
  }
}

actor "Front Desk\\nReceptionist" as FrontDesk
actor "Hotel\\nAdministrator" as Admin

' Force Column 1 to be to the LEFT of Column 2
"Guest Public Services" -[hidden]-> "Administrative & Staff Operations"

' Guest connections (Left side to Column 1)
Guest --> UC_Browse
Guest --> UC_Gallery
Guest --> UC_Calendar
Guest --> UC_CardSelect
Guest --> UC_Reserve
Guest --> UC_Payment
Guest --> UC_Status
Guest --> UC_Cancel

' Front Desk connections (Right side - Operational)
UC_Review <-- FrontDesk
UC_Approve <-- FrontDesk
UC_CheckIn <-- FrontDesk
UC_CheckOut <-- FrontDesk

' Hotel Admin connections (Right side - Management & Oversight)
UC_Review <-- Admin
UC_Approve <-- Admin
UC_CheckIn <-- Admin
UC_CheckOut <-- Admin
UC_Rooms <-- Admin
UC_Users <-- Admin
UC_Audit <-- Admin
UC_Reports <-- Admin

@enduml
"""

# =========================================================================
# FIGURE 4: ACTIVITY DIAGRAM (Reservation, FCFS Validation, Checkout Turnover)
# =========================================================================
PUML_ACTIVITY = """
@startuml
skinparam defaultFontName "Times New Roman"
skinparam defaultFontSize 14
skinparam activityFontSize 14
skinparam arrowFontSize 13
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6

start
:Guest opens iReserba web portal;
:Browses rooms and inspects magnified photo gallery;
:Checks real-time room occupancy on calendar;
:Selects preferred room cards via interactive checkboxes;
:Enters guest details and specifies check-in/out dates;
:System validates date format and computes estimated charges;
:System creates reservation with 'Pending' status\\n(Overlapping bookings permitted under FCFS rule);
:Guest views booking summary and GCash QR payment instructions;
:Guest sends payment via GCash and uploads proof of deposit;
:Front Desk receptionist receives pending notification;
:Front Desk reviews booking details and verifies GCash reference number;

if (Is GCash payment valid and confirmed?) then (Yes)
  :Front Desk approves reservation;
  :System transitions status to 'Approved';
  :System locks room inventory for selected dates;
  :System flags or cancels conflicting unconfirmed pending bookings;
  :System dispatches automated email confirmation to guest;
  :Guest arrives on scheduled check-in date;
  :Front Desk records check-in and logs arrival status (On-time/Late);
  :Guest completes stay and prepares for check-out;
  :Front Desk processes check-out turnover;
  :System transitions status to 'Completed';
  :System resets room availability on the general calendar;
  :System issues official digital billing receipt;
else (No)
  :Front Desk declines reservation request;
  :System transitions status to 'Declined';
  :System sends cancellation notification email to guest;
endif

stop
@enduml
"""

# =========================================================================
# FIGURE 5: CLASS DIAGRAM (Clean headers, light backgrounds, legible text)
# =========================================================================
PUML_CLASS = """
@startuml
skinparam defaultFontName "Times New Roman"
skinparam defaultFontSize 13
skinparam classFontSize 14
skinparam classFontStyle bold
skinparam classAttributeFontSize 12
skinparam classAttributeIconSize 0
skinparam arrowFontSize 12
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6

class User {
  +id : int
  +name : string
  +email : string
  +password : string
  +role : string
  +phone : string
  +authenticate() : bool
  +updateProfile() : bool
}

class Guest {
  +affiliation : string
  +institutionType : string
  +browseRooms() : array
  +submitReservation() : string
  +uploadReceipt() : bool
}

class Receptionist {
  +shift : string
  +reviewPendingQueue() : array
  +verifyPayment(refCode) : bool
  +processCheckIn(refCode) : bool
  +processCheckOut(refCode) : bool
}

class Admin {
  +manageRooms() : bool
  +manageUsers() : bool
  +viewAuditTrail() : array
  +generateReports() : file
}

class Room {
  +id : string
  +name : string
  +category : string
  +capacity : int
  +pricePerNight : decimal
  +status : string
  +description : string
  +checkAvailability(dates) : bool
  +updateStatus(newStatus) : bool
}

class RoomGallery {
  +id : int
  +roomId : string
  +imagePath : string
  +title : string
  +isFeatured : bool
  +uploadViaDropzone() : bool
}

class Reservation {
  +id : int
  +refCode : string
  +guestName : string
  +email : string
  +phone : string
  +roomId : string
  +checkInDate : date
  +checkOutDate : date
  +totalAmount : decimal
  +status : string
  +calculateTotal() : decimal
  +approve(staffId) : bool
  +completeTurnover() : bool
}

class Payment {
  +id : int
  +refCode : string
  +paymentMethod : string
  +gcashRefNumber : string
  +receiptImage : string
  +amountPaid : decimal
  +verifiedBy : string
  +status : string
  +validateProof() : bool
}

class AuditLog {
  +id : int
  +userLabel : string
  +action : string
  +logType : string
  +createdAt : timestamp
  +recordLog() : void
}

User <|-- Guest
User <|-- Receptionist
User <|-- Admin

Room "1" *-- "0..*" RoomGallery : contains
Guest "1" --> "0..*" Reservation : creates
Room "1" <-- "0..*" Reservation : books
Reservation "1" *-- "1" Payment : requires
Receptionist "1" --> "0..*" Reservation : manages
Admin "1" --> "0..*" Room : configures
Admin "1" --> "0..*" AuditLog : audits

@enduml
"""

# =========================================================================
# FIGURE 6: SEQUENCE DIAGRAM (Accurate lifelines, connected messages)
# =========================================================================
PUML_SEQUENCE = """
@startuml
skinparam defaultFontName "Times New Roman"
skinparam defaultFontSize 13
skinparam actorFontSize 14
skinparam actorFontStyle bold
skinparam participantFontSize 13
skinparam participantFontStyle bold
skinparam arrowFontSize 12
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6

actor "Guest" as Guest
participant "iReserba Web UI" as UI
participant "Reservation Controller\\n(PHP 8.2)" as Controller
database "MySQL 8.0\\nDatabase" as DB
actor "Front Desk Staff" as Staff

== Room Inquiry & Booking Submission ==
Guest -> UI: Select room cards, dates & input details
activate UI
UI -> Controller: checkAvailability(roomId, dates)
activate Controller
Controller -> DB: SELECT * FROM reservations WHERE status='Approved'
activate DB
DB --> Controller: Return approved date bookings
deactivate DB
Controller --> UI: Confirm room vacant for dates
deactivate Controller
Guest -> UI: Confirm booking & upload GCash receipt
UI -> Controller: submitReservation(bookingData, receiptImage)
activate Controller
Controller -> DB: INSERT INTO reservations (status='Pending')
activate DB
DB --> Controller: Return reference code (e.g., ISATU-MH-2026-XXXX)
deactivate DB
Controller --> UI: Return reservation summary & refCode
deactivate Controller
UI --> Guest: Display pending confirmation & booking receipt
deactivate UI

== Front Desk Verification & First-to-Pay Approval ==
Staff -> UI: Log in & open pending reservations hub
activate UI
UI -> Controller: getPendingReservations()
activate Controller
Controller -> DB: SELECT * FROM reservations WHERE status='Pending'
activate DB
DB --> Controller: Return pending queue with payment slips
deactivate DB
Controller --> UI: Render guest list and deposit screenshots
deactivate Controller
Staff -> UI: Verify GCash ref# and click "Approve"
UI -> Controller: verifyPayment(refCode, 'Approved', staffId)
activate Controller
Controller -> DB: UPDATE reservations SET status='Approved' WHERE refCode=?
activate DB
DB --> Controller: Status updated
deactivate DB
Controller -> DB: INSERT INTO audit_logs (action='Payment Approved')
activate DB
DB --> Controller: Log recorded
deactivate DB
Controller --> UI: Return approval confirmation
deactivate Controller
UI --> Staff: Display toast confirmation & update calendar lock
deactivate UI

== Check-In, Turnover & Check-Out Completion ==
Staff -> UI: Process guest arrival check-in
activate UI
UI -> Controller: processCheckIn(refCode)
activate Controller
Controller -> DB: UPDATE reservations SET arrivalStatus='On-Time'
activate DB
DB --> Controller: Check-in recorded
deactivate DB
Controller --> UI: Check-in confirmed
deactivate Controller
deactivate UI

Staff -> UI: Process guest departure check-out
activate UI
UI -> Controller: processCheckOut(refCode)
activate Controller
Controller -> DB: UPDATE reservations SET status='Completed'
activate DB
Controller -> DB: UPDATE rooms SET status='Available'
DB --> Controller: Turnover recorded & room released
deactivate DB
Controller --> UI: Return turnover confirmation & digital receipt
deactivate Controller
UI --> Staff: Room inventory reset to available
deactivate UI

@enduml
"""

def generate_all():
    diagrams = {
        "Figure_3_Use_Case_Diagram.png": PUML_USE_CASE,
        "Figure_4_Activity_Diagram.png": PUML_ACTIVITY,
        "Figure_5_Class_Diagram.png": PUML_CLASS,
        "Figure_6_Sequence_Diagram.png": PUML_SEQUENCE,
    }
    
    for filename, code in diagrams.items():
        out_path = os.path.join(DIAG_DIR, filename)
        download_plantuml(code.strip(), out_path)

if __name__ == "__main__":
    generate_all()
