import plantuml
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

server = plantuml.PlantUML(url='http://www.plantuml.com/plantuml/img/')
out_dir = 'Documentation/diagrams'
os.makedirs(out_dir, exist_ok=True)

# 1. Prototyping Model SDLC Diagram
prototyping_puml = """
@startuml
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 14
skinparam roundCorner 15
skinparam shadowing true

skinparam activity {
  BackgroundColor #F0F4F8
  BorderColor #002B66
  BorderThickness 2
  FontColor #002B66
  FontSize 14
  FontStyle bold
}

skinparam arrow {
  Color #002B66
  Thickness 2
  FontColor #002B66
  FontSize 12
  FontStyle bold
}

title <font size=18 color="#002B66"><b>Prototyping Model SDLC for iReserba Mini Hotel System</b></font>

(*) --> "<b>1. Requirements Gathering & Analysis</b>\n• Interview mini-hotel staff & administrators\n• Identify manual logbook and reservation bottlenecks\n• Define online booking, calendar & payment requirements" as Phase1

Phase1 --> "<b>2. Quick Design</b>\n• Design responsive UI wireframes in Bootstrap 5\n• Formulate MySQL 8.0 relational schema (mhrs_db)\n• Structure first-come, first-served reservation flow" as Phase2

Phase2 --> "<b>3. Prototype Development</b>\n• Build working prototype using Native PHP & JavaScript\n• Implement room showcase, calendar & dropzone gallery\n• Develop Front Desk & Executive Admin portals" as Phase3

Phase3 --> "<b>4. User Evaluation & Testing</b>\n• Demonstrate working prototype to staff & advisers\n• Collect feedback on usability, booking flow & navigation\n• Assess transaction clarity & GCash verification steps" as Phase4

Phase4 --> "<b>5. Prototype Refinement</b>\n• Refine reservation status rules (Pending, Approved, etc.)\n• Enhance minimalist segmented pills & card design\n• Add institutional discount policies & audit logging" as Phase5

Phase5 -left-> "<b>Need Changes / Feedback</b>" : Iterate
"<b>Need Changes / Feedback</b>" -up-> Phase2

Phase5 --> "<b>6. System Verification & Security Testing</b>\n• Validate form inputs, session RBAC & PDO queries\n• Perform cross-browser & mobile responsiveness checks\n• Conduct ISO/IEC 25010 software quality evaluation" as Phase6

Phase6 --> "<b>7. Final Deployment & Operational Launch</b>\n• Configure Apache web server and MySQL 8.0\n• Deploy to Hostinger Cloud production environment\n• Conduct end-user training for front desk staff" as Phase7

Phase7 --> (*)
@enduml
"""

# 2. Use Case Diagram (Balanced Left & Right Actors)
usecase_puml = """
@startuml
left to right direction
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
skinparam packageFontSize 15
skinparam packageFontStyle bold
skinparam roundCorner 12
skinparam shadowing true

skinparam actor {
  BackgroundColor #F7FAFC
  BorderColor #002B66
  BorderThickness 2
  FontColor #002B66
  FontSize 14
  FontStyle bold
}

skinparam usecase {
  BackgroundColor #F0F4F8
  BorderColor #002B66
  BorderThickness 1.5
  FontColor #002B66
  FontSize 12.5
  FontStyle bold
}

skinparam arrow {
  Color #002B66
  Thickness 1.5
  FontColor #002B66
  FontSize 11
}

actor "<b>Guest / Visitor</b>\n(Public / Student / Faculty)" as Guest #FFF8E7

rectangle "<b>iReserba: ISAT U Dumangas Campus Mini Hotel Reservation System</b>" as SystemBoundary {
  
  package "Guest Public Services" {
    usecase "UC1: View Room Accommodations\nand Amenities" as UC1
    usecase "UC2: Browse Photo Gallery\nwith Lightbox Magnifier" as UC2
    usecase "UC3: Check Room Availability\nvia Interactive Calendar" as UC3
    usecase "UC4: Submit Online Reservation\nRequest" as UC4
    usecase "UC5: Upload GCash / Bank\nDeposit Proof" as UC5
    usecase "UC6: Track Booking Status\nvia Reference Code" as UC6
  }

  package "Front Desk Operations Hub" {
    usecase "UC7: Verify Deposit Proof\nand GCash Reference" as UC7
    usecase "UC8: Approve / Decline Reservation\n(First-Come, First-Served)" as UC8
    usecase "UC9: Process Guest Check-In\nand Room Turnover" as UC9
    usecase "UC10: Process Guest Check-Out\nand Final Settlement" as UC10
    usecase "UC11: Register On-Site\nWalk-In Guests" as UC11
  }

  package "Executive Administration Suite" {
    usecase "UC12: Manage Room Inventory\nand Dropzone Gallery" as UC12
    usecase "UC13: Configure Institutional\nDiscount Matrix" as UC13
    usecase "UC14: Manage Staff Accounts\nand Shift RBAC" as UC14
    usecase "UC15: Monitor System Audit\nTrail and Access Logs" as UC15
    usecase "UC16: Generate Analytical Reports\nand CSV Export" as UC16
  }
}

actor "<b>Front Desk / Receptionist</b>\n(Level 2 Operational Staff)" as FrontDesk #EBF3FB
actor "<b>Executive Administrator</b>\n(Level 3 Supervisory Admin)" as Admin #EBF3FB

' Left Actor Connections
Guest --> UC1
Guest --> UC2
Guest --> UC3
Guest --> UC4
Guest --> UC6

' Included usecase
UC4 .> UC5 : <<include>>

' Right Actor Connections - Front Desk
FrontDesk --> UC7
FrontDesk --> UC8
FrontDesk --> UC9
FrontDesk --> UC10
FrontDesk --> UC11
FrontDesk --> UC3

UC8 .> UC7 : <<include>>
UC10 .> UC9 : <<extend>>

' Right Actor Connections - Administrator
Admin --> UC12
Admin --> UC13
Admin --> UC14
Admin --> UC15
Admin --> UC16
Admin --> UC8

' Generalization between staff roles
FrontDesk <|-- Admin
@enduml
"""

# 3. Activity Diagram (Swimlanes for pristine clarity)
activity_puml = """
@startuml
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
skinparam roundCorner 10
skinparam shadowing true

skinparam swimlane {
  BorderColor #002B66
  BorderThickness 2
  TitleBackgroundColor #002B66
  TitleFontColor #FFFFFF
  TitleFontSize 14
  TitleFontStyle bold
}

skinparam activity {
  BackgroundColor #F0F4F8
  BorderColor #002B66
  BorderThickness 1.5
  FontColor #002B66
  FontSize 12.5
  FontStyle bold
}

skinparam arrow {
  Color #002B66
  Thickness 1.5
  FontColor #002B66
  FontSize 11
}

skinparam decision {
  BackgroundColor #FFF8E7
  BorderColor #D4AF37
  FontColor #002B66
  FontSize 12
  FontStyle bold
}

|Guest|
start
:Browse Mini Hotel Rooms, Photos & Amenities;
:Select Room, Preferred Dates & Guest Count;
:Input Personal, Contact & Affiliation Details;
:Review Computed Rate with Institutional Discount;
:Scan GCash QR Code & Attach Deposit Receipt;
:Submit Reservation Request;

|iReserba System|
:Receive & Validate Reservation Data;
:Verify Dates on Room Schedule;
:Generate Pending Reservation Record\n(Allow overlapping Pending under FCFS rule);
:Generate Unique Reference Code (ISATU-MH-2026-XXXX);
:Display Confirmation & Tracking Details to Guest;

|Front Desk Receptionist|
:Access Receptionist Operations Portal;
:Review Pending Reservations Queue;
:Inspect Attached Receipt & GCash Reference Number;

if (Deposit Verified & Room Available?) then (Yes: Confirmed)
  :Approve Reservation;
  |iReserba System|
  :Update Status to **Approved**;
  :Lock Room Dates on Live Calendar;
  |Front Desk Receptionist|
  :Await Guest Arrival on Check-In Date;
  :Verify Identification & Process Check-In;
  |iReserba System|
  :Update Room Status to **Occupied**;
  |Front Desk Receptionist|
  :Guest Completes Stay at Mini Hotel;
  :Process Check-Out & Collect Balance (if any);
  |iReserba System|
  :Update Reservation Status to **Completed**;
  :Set Room Status to **Turnover / Cleaning**;
  :Release Room to **Available** after Turnover;
  |Front Desk Receptionist|
  :Log Transaction in System Audit Trail;
  stop
else (No: Unpaid / Conflict)
  :Decline Reservation with Remarks;
  |iReserba System|
  :Update Status to **Declined / Cancelled**;
  :Notify Guest to Contact Front Desk;
  stop
endif
@enduml
"""

# 4. Class Diagram
class_puml = """
@startuml
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
skinparam roundCorner 10
skinparam shadowing true

skinparam class {
  BackgroundColor #F0F4F8
  BorderColor #002B66
  BorderThickness 1.5
  FontColor #002B66
  FontSize 12.5
  FontStyle bold
  HeaderBackgroundColor #002B66
  FontColor<<entity>> #FFFFFF
}

skinparam arrow {
  Color #002B66
  Thickness 1.5
  FontColor #002B66
  FontSize 11
}

class Room {
  - id: VARCHAR(32) [PK]
  - name: VARCHAR(150)
  - category: VARCHAR(50)
  - pricePerNight: DECIMAL(10,2)
  - capacity: VARCHAR(50)
  - size: VARCHAR(50)
  - image: VARCHAR(255)
  - images: TEXT [JSON Array]
  - status: VARCHAR(50)
  - amenities: TEXT [JSON Array]
  - description: TEXT
  - createdAt: TIMESTAMP
  - updatedAt: TIMESTAMP
  --
  + checkAvailability(checkIn, checkOut): bool
  + updateStatus(newStatus): bool
  + attachGalleryImage(src, title): void
  + setPrimaryPhoto(src): void
}

class Reservation {
  - id: INT UNSIGNED [PK, AI]
  - refCode: VARCHAR(50) [UNIQUE]
  - guestName: VARCHAR(150)
  - email: VARCHAR(150)
  - phone: VARCHAR(50)
  - affiliation: VARCHAR(50)
  - affiliationLabel: VARCHAR(100)
  - roomId: VARCHAR(32) [FK]
  - roomName: VARCHAR(150)
  - checkIn: DATE
  - checkOut: DATE
  - guestsCount: INT
  - totalNights: INT
  - baseRatePerNight: DECIMAL(10,2)
  - discountPercent: DECIMAL(5,2)
  - totalAmount: DECIMAL(10,2)
  - paymentTerm: VARCHAR(30)
  - amountPaid: DECIMAL(10,2)
  - balance: DECIMAL(10,2)
  - paymentMethod: VARCHAR(50)
  - gcashRef: VARCHAR(100)
  - receiptImage: VARCHAR(255)
  - paymentStatus: VARCHAR(100)
  - status: VARCHAR(50)
  - createdAt: DATE
  - updatedAt: TIMESTAMP
  --
  + calculateBill(nights, rate, discount): float
  + verifyPayment(staffId, receipt): bool
  + approveReservation(): bool
  + processCheckIn(): bool
  + processCheckOut(): bool
  + cancelReservation(reason): bool
}

class Staff {
  - id: VARCHAR(32) [PK]
  - name: VARCHAR(150)
  - email: VARCHAR(150) [UNIQUE]
  - password: VARCHAR(255)
  - role: VARCHAR(50)
  - shift: VARCHAR(100)
  - status: VARCHAR(30)
  - lastActive: VARCHAR(100)
  - createdAt: TIMESTAMP
  --
  + authenticate(email, password): bool
  + hasAdminPrivilege(): bool
  + updateShift(newShift): bool
}

class DiscountSetting {
  - affiliationKey: VARCHAR(50) [PK]
  - discountPercent: DECIMAL(5,2)
  - description: VARCHAR(255)
  - updatedAt: TIMESTAMP
  --
  + getDiscount(key): float
  + updateRate(key, percent): bool
}

class AuditLog {
  - id: INT UNSIGNED [PK, AI]
  - logCode: VARCHAR(50)
  - timestampLabel: VARCHAR(100)
  - userLabel: VARCHAR(150)
  - action: TEXT
  - type: VARCHAR(50)
  - createdAt: TIMESTAMP
  --
  + recordLog(user, action, type): void
  + fetchRecentLogs(limit): array
}

class Inquiry {
  - id: INT UNSIGNED [PK, AI]
  - fullName: VARCHAR(150)
  - email: VARCHAR(150)
  - message: TEXT
  - status: VARCHAR(30)
  - createdAt: TIMESTAMP
  --
  + submitInquiry(): bool
  + markResolved(): bool
}

' Relationships
Room "1" *-- "0..*" Reservation : accommodates >
Staff "1" -- "0..*" Reservation : approves / manages >
Staff "1" -- "0..*" AuditLog : triggers >
Reservation "0..*" ..> "1" DiscountSetting : applies >
@enduml
"""

# 5. Sequence Diagram
sequence_puml = """
@startuml
autonumber
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
skinparam roundCorner 8
skinparam shadowing true

skinparam actor {
  BackgroundColor #F7FAFC
  BorderColor #002B66
  FontColor #002B66
  FontSize 13
  FontStyle bold
}

skinparam participant {
  BackgroundColor #F0F4F8
  BorderColor #002B66
  FontColor #002B66
  FontSize 13
  FontStyle bold
}

skinparam sequence {
  ArrowColor #002B66
  ArrowThickness 1.5
  LifeLineBorderColor #002B66
  LifeLineBackgroundColor #EBF3FB
  GroupBorderColor #002B66
  GroupHeaderFontColor #002B66
  GroupFontColor #002B66
}

actor "Guest" as Guest #FFF8E7
participant "iReserba Web UI\n(Bootstrap/JS)" as UI
participant "API Gateway & Router\n(PHP 8.2 api/index.php)" as API
database "MySQL 8.0 Database\n(mhrs_db)" as DB
actor "Front Desk Staff\n(Receptionist)" as Staff #EBF3FB

Guest -> UI : Select Room, Dates & Attach GCash Receipt
UI -> API : POST api/index.php?endpoint=reservations\n(guest, dates, discount, receipt)
activate API

API -> DB : Query active bookings for selected Room & Dates
activate DB
DB --> API : Return room occupancy status
deactivate DB

API -> DB : INSERT INTO reservations (status='Pending', ...)\n[First-Come First-Served Queue]
activate DB
DB --> API : Confirm record saved (Ref: ISATU-MH-2026-XXXX)
deactivate DB

API --> UI : JSON {success: true, refCode: 'ISATU-MH-2026-XXXX'}
deactivate API
UI --> Guest : Display Booking Confirmation & Reference Code

== Front Desk Verification & Approval ==

Staff -> UI : Login & Open Front Desk Operations Hub
UI -> API : GET api/index.php?endpoint=reservations
activate API
API -> DB : SELECT * FROM reservations WHERE status='Pending'
activate DB
DB --> API : Return pending reservation list
deactivate DB
API --> UI : Render pending queue with deposit attachments
deactivate API

Staff -> UI : Review Receipt & Click "Approve Reservation"
UI -> API : POST api/index.php?endpoint=reservations&action=verify\n{refCode, status='Approved'}
activate API

API -> DB : UPDATE reservations SET status='Approved'
activate DB
DB --> API : Update success
deactivate DB

API -> DB : INSERT INTO audit_logs (Staff approved reservation)
activate DB
DB --> API : Log recorded
deactivate DB

API --> UI : JSON {success: true, message: 'Reservation Approved'}
deactivate API
UI --> Staff : Update badge, calendar locks & toast notification

== Arrival & Turnover Completion ==

Staff -> UI : Execute Check-In on arrival date
UI -> DB : UPDATE rooms SET status='Occupied'
Staff -> UI : Execute Check-Out on departure date
UI -> DB : UPDATE reservations SET status='Completed',\nrooms SET status='Turnover'
@enduml
"""

diagrams = [
    ('Figure_2_Prototyping_Model.png', prototyping_puml),
    ('Figure_3_Use_Case_Diagram.png', usecase_puml),
    ('Figure_4_Activity_Diagram.png', activity_puml),
    ('Figure_5_Class_Diagram.png', class_puml),
    ('Figure_6_Sequence_Diagram.png', sequence_puml),
]

for filename, puml_src in diagrams:
    print(f"Generating {filename}...")
    try:
        png_bytes = server.processes(puml_src)
        out_path = os.path.join(out_dir, filename)
        with open(out_path, 'wb') as f:
            f.write(png_bytes)
        print(f"-> Successfully saved {out_path} ({len(png_bytes)} bytes)")
    except Exception as e:
        print(f"Error generating {filename}: {e}")

print("PlantUML diagram generation complete!")

