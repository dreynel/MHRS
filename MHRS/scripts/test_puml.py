# -*- coding: utf-8 -*-
import plantuml

server = plantuml.PlantUML(url='http://www.plantuml.com/plantuml/img/')

puml = """
@startuml
left to right direction
skinparam defaultFontName "Times New Roman"
skinparam defaultFontSize 14
skinparam actorFontSize 15
skinparam actorFontStyle bold
skinparam usecaseFontSize 13
skinparam packageFontSize 16
skinparam packageFontStyle bold
skinparam arrowFontSize 12
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6

actor "Guest / Visitor" as Guest

rectangle "iReserba: Web-Based Registration and Reservation System" {
  usecase "Browse Rooms & Amenities" as UC_Browse
  usecase "Inspect Photo Gallery (Magnifier)" as UC_Gallery
  usecase "Check Calendar Room Availability" as UC_Calendar
  usecase "Select Rooms via Interactive Cards" as UC_CardSelect
  usecase "Submit Online Reservation Request" as UC_Reserve
  usecase "Upload GCash Payment Proof" as UC_Payment
  usecase "Track Booking via Reference Code" as UC_Status
  usecase "Cancel Pending Booking Request" as UC_Cancel

  usecase "Review Pending Bookings (FCFS)" as UC_Review
  usecase "Verify GCash Receipt & Approve" as UC_Approve
  usecase "Record Check-In (On-Time / Late)" as UC_CheckIn
  usecase "Process Check-Out (Room Turnover)" as UC_CheckOut
  usecase "Manage Room Catalog & Dropzone Photos" as UC_Rooms
  usecase "Manage User & Staff Accounts" as UC_Users
  usecase "Monitor System Audit Trail" as UC_Audit
  usecase "Generate Occupancy & Revenue Reports" as UC_Reports
}

actor "Front Desk\\nReceptionist" as FrontDesk
actor "Hotel\\nAdministrator" as Admin

' Force two columns inside the rectangle
UC_Browse -[hidden]right- UC_Review
UC_Gallery -[hidden]right- UC_Approve
UC_Calendar -[hidden]right- UC_CheckIn
UC_CardSelect -[hidden]right- UC_CheckOut
UC_Reserve -[hidden]right- UC_Rooms
UC_Payment -[hidden]right- UC_Users
UC_Status -[hidden]right- UC_Audit
UC_Cancel -[hidden]right- UC_Reports

' Guest connections (Left side to Column 1)
Guest --> UC_Browse
Guest --> UC_Gallery
Guest --> UC_Calendar
Guest --> UC_CardSelect
Guest --> UC_Reserve
Guest --> UC_Payment
Guest --> UC_Status
Guest --> UC_Cancel

' Front Desk connections (Right side to Column 2)
UC_Review <-- FrontDesk
UC_Approve <-- FrontDesk
UC_CheckIn <-- FrontDesk
UC_CheckOut <-- FrontDesk
UC_Reports <-- FrontDesk

' Administrator connections (Right side to Column 2)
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

png = server.processes(puml)
with open("Documentation/diagrams/test_usecase.png", "wb") as f:
    f.write(png)
print("Saved test_usecase.png successfully! Size:", len(png))

