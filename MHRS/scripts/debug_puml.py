import plantuml
import traceback

server = plantuml.PlantUML(url='http://www.plantuml.com/plantuml/img/')

# Test 1: Prototyping
proto = """@startuml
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
  FontSize 13
  FontStyle bold
}

skinparam arrow {
  Color #002B66
  Thickness 2
  FontColor #002B66
  FontSize 12
  FontStyle bold
}

(*) --> "1. Requirements Gathering & Analysis\n* Interview hotel staff & administrators\n* Analyze logbook reservation bottlenecks\n* Define calendar, payment & room needs" as P1

P1 --> "2. Quick Design\n* Wireframe responsive UI in Bootstrap 5\n* Design MySQL 8.0 schema (mhrs_db)\n* Plan first-come first-served queue" as P2

P2 --> "3. Prototype Development\n* Code working web app in PHP & JavaScript\n* Build calendar & dropzone room gallery\n* Create Front Desk & Admin portals" as P3

P3 --> "4. User Evaluation & Testing\n* Demonstrate working system to users\n* Gather feedback on booking & verification\n* Evaluate flow and usability" as P4

P4 --> "5. Prototype Refinement\n* Refine reservation status workflow\n* Enhance segmented pills & card layouts\n* Implement discount matrix & audit logs" as P5

P5 --> "6. System Testing & Quality Evaluation\n* Input validation & RBAC security checks\n* Cross-device mobile responsiveness\n* ISO/IEC 25010 software quality evaluation" as P6

P6 --> "7. Final Deployment & Launch\n* Deploy to Hostinger Cloud environment\n* Database migration & staff orientation\n* Operational use for Dumangas Mini Hotel" as P7

P7 --> (*)

P5 -left-> "Iterative Prototype Revision" : Feedback loop
"Iterative Prototype Revision" -up-> P2
@enduml"""

try:
    data = server.processes(proto)
    with open('Documentation/diagrams/Figure_2_Prototyping_Model.png', 'wb') as f:
        f.write(data)
    print("Figure 2 successfully generated! Bytes:", len(data))
except Exception as e:
    print("Figure 2 error:")
    traceback.print_exc()

# Test 2: Sequence
seq = """@startuml
autonumber
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
skinparam roundCorner 8
skinparam shadowing true

actor Guest #FFF8E7
participant "iReserba Web UI" as UI
participant "API Gateway (PHP)" as API
database "MySQL Database" as DB
actor "Front Desk Staff" as Staff #EBF3FB

Guest -> UI : Select Room, Dates & Attach GCash Receipt
UI -> API : POST api/index.php?endpoint=reservations
activate API

API -> DB : Check active bookings for Room & Dates
activate DB
DB --> API : Return room occupancy status
deactivate DB

API -> DB : INSERT INTO reservations (status='Pending')
activate DB
DB --> API : Record saved (Ref: ISATU-MH-2026-XXXX)
deactivate DB

API --> UI : JSON {success: true, refCode}
deactivate API
UI --> Guest : Show Confirmation & Reference Code

== Front Desk Verification & Approval ==

Staff -> UI : Login & View Operations Hub
UI -> API : GET api/index.php?endpoint=reservations
activate API
API -> DB : SELECT * FROM reservations WHERE status='Pending'
activate DB
DB --> API : Return pending list
deactivate DB
API --> UI : Render pending queue with deposit proofs
deactivate API

Staff -> UI : Review Receipt & Click Approve
UI -> API : POST api/index.php?endpoint=reservations&action=verify
activate API

API -> DB : UPDATE reservations SET status='Approved'
activate DB
DB --> API : Success
deactivate DB

API -> DB : INSERT INTO audit_logs (Staff approved reservation)
activate DB
DB --> API : Log saved
deactivate DB

API --> UI : JSON {success: true}
deactivate API
UI --> Staff : Toast Notification & Calendar Lock

== Arrival & Checkout Completion ==

Staff -> UI : Process Check-In on arrival date
UI -> DB : UPDATE rooms SET status='Occupied'
Staff -> UI : Process Check-Out on departure date
UI -> DB : UPDATE reservations SET status='Completed'
@enduml"""

try:
    data = server.processes(seq)
    with open('Documentation/diagrams/Figure_6_Sequence_Diagram.png', 'wb') as f:
        f.write(data)
    print("Figure 6 successfully generated! Bytes:", len(data))
except Exception as e:
    print("Figure 6 error:")
    traceback.print_exc()

# Test 3: Use Case
uc = """@startuml
left to right direction
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam defaultFontSize 13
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

actor "Guest / Visitor" as Guest #FFF8E7
actor "Front Desk Staff" as FrontDesk #EBF3FB
actor "Executive Admin" as Admin #EBF3FB

rectangle "iReserba: Mini Hotel Reservation System" {
  usecase "View Rooms and Amenities" as UC1
  usecase "Browse Photo Gallery" as UC2
  usecase "Check Room Availability" as UC3
  usecase "Submit Online Reservation" as UC4
  usecase "Upload Payment Deposit Proof" as UC5
  usecase "Track Booking Status" as UC6
  
  usecase "Verify Deposit Proof" as UC7
  usecase "Approve or Decline Booking" as UC8
  usecase "Process Guest Check-In" as UC9
  usecase "Process Guest Check-Out" as UC10
  usecase "Register Walk-In Guest" as UC11
  
  usecase "Manage Room Inventory" as UC12
  usecase "Configure Discount Matrix" as UC13
  usecase "Manage Staff Accounts" as UC14
  usecase "Monitor System Audit Trail" as UC15
  usecase "Generate Analytical Reports" as UC16
}

Guest --> UC1
Guest --> UC2
Guest --> UC3
Guest --> UC4
Guest --> UC6

UC4 ..> UC5 : <<include>>

FrontDesk --> UC7
FrontDesk --> UC8
FrontDesk --> UC9
FrontDesk --> UC10
FrontDesk --> UC11
FrontDesk --> UC3

UC8 ..> UC7 : <<include>>

Admin --> UC12
Admin --> UC13
Admin --> UC14
Admin --> UC15
Admin --> UC16
Admin --> UC8

FrontDesk <|-- Admin
@enduml"""

try:
    data = server.processes(uc)
    with open('Documentation/diagrams/Figure_3_Use_Case_Diagram.png', 'wb') as f:
        f.write(data)
    print("Figure 3 successfully generated! Bytes:", len(data))
except Exception as e:
    print("Figure 3 error:")
    traceback.print_exc()

