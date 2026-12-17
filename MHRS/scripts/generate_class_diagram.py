# -*- coding: utf-8 -*-
"""
Generate simplified Class Diagram for MHRS.
No +/- symbols, clean modern styling.
Output saved to "new diags/4_Class_Diagram.png".
"""

import os
import plantuml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "new diags")
os.makedirs(OUT_DIR, exist_ok=True)

server = plantuml.PlantUML(url="http://www.plantuml.com/plantuml/img/")

CLASS_DIAGRAM = """
@startuml
skinparam defaultFontName "Arial"
skinparam defaultFontSize 12
skinparam dpi 200
skinparam shadowing false
skinparam roundcorner 6
skinparam classAttributeIconSize 0
hide circle

skinparam ClassBorderColor #0f2b5c
skinparam ClassBackgroundColor #ffffff
skinparam ClassHeaderBackgroundColor #eef3fb
skinparam ArrowColor #333333
skinparam ArrowThickness 1.2

title Mini Hotel Reservation System - Class Diagram

class Guest {
  guestId: int
  fullName: string
  email: string
  contactNumber: string
  affiliation: string
  --
  submitReservation()
  trackReservation()
  uploadPaymentProof()
}

class Reservation {
  reservationId: int
  referenceCode: string
  checkInDate: date
  checkOutDate: date
  totalAmount: decimal
  balance: decimal
  status: string
  --
  calculateBill()
  applyDiscount()
  confirmBooking()
  cancelBooking()
}

class Room {
  roomId: int
  roomNumber: string
  roomType: string
  ratePerNight: decimal
  capacity: int
  status: string
  --
  checkAvailability()
  updateStatus()
  updateRate()
}

class Payment {
  paymentId: int
  amountPaid: decimal
  paymentMethod: string
  referenceNumber: string
  receiptImage: string
  paymentStatus: string
  --
  recordPayment()
  verifyReceipt()
  issueReceipt()
}

class DiscountPolicy {
  discountId: int
  discountType: string
  percentage: decimal
  status: string
  --
  validateEligibility()
  calculateDiscount()
}

class User {
  userId: int
  username: string
  fullName: string
  role: string
  status: string
  --
  logIn()
  logOut()
  updateProfile()
}

class Receptionist {
  shiftSchedule: string
  --
  verifyPaymentProof()
  processCheckIn()
  processCheckOut()
  createWalkIn()
}

class Administrator {
  adminLevel: string
  --
  manageRooms()
  manageGallery()
  manageStaff()
  configureDiscounts()
  generateReports()
}

class GalleryPhoto {
  photoId: int
  title: string
  category: string
  imagePath: string
  displayOrder: int
  --
  addPhoto()
  editPhoto()
  deletePhoto()
}

class AuditLog {
  logId: int
  action: string
  performedBy: string
  timestamp: datetime
  details: string
  --
  logActivity()
  viewLogs()
}

' Inheritance
User <|-- Receptionist
User <|-- Administrator

' Associations
Guest "1" --> "0..*" Reservation : books
Reservation "0..*" --> "1" Room : assigns
Reservation "1" *-- "1..*" Payment : contains
Reservation ..> DiscountPolicy : applies

Receptionist ..> Reservation : manages
Receptionist ..> Payment : verifies

Administrator ..> Room : configures
Administrator ..> GalleryPhoto : maintains
Administrator ..> DiscountPolicy : updates
Administrator ..> AuditLog : reviews

@enduml
"""

out_path = os.path.join(OUT_DIR, "4_Class_Diagram.png")
print("Generating Class Diagram...")
data = server.processes(CLASS_DIAGRAM)
with open(out_path, "wb") as f:
    f.write(data)
print(f"Saved: {out_path} ({len(data)} bytes)")
