# -*- coding: utf-8 -*-
"""
Generate simplified, per-actor UML diagrams for MHRS.
Outputs PNG images only into the "new diags" folder (manuscript untouched).

Actors: Guest, Receptionist, Administrator
Diagrams per actor: Use Case, Activity, Sequence
"""

import os
import plantuml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "new diags")
os.makedirs(OUT_DIR, exist_ok=True)

server = plantuml.PlantUML(url="http://www.plantuml.com/plantuml/img/")

STYLE = """
skinparam defaultFontName "Arial"
skinparam defaultFontSize 13
skinparam dpi 180
skinparam shadowing false
skinparam roundcorner 8
skinparam ArrowColor #333333
skinparam ActorBorderColor #0f2b5c
skinparam ActorBackgroundColor #ffffff
skinparam UsecaseBorderColor #0f2b5c
skinparam UsecaseBackgroundColor #eef3fb
skinparam RectangleBorderColor #0f2b5c
skinparam ActivityBorderColor #0f2b5c
skinparam ActivityBackgroundColor #eef3fb
skinparam ActivityDiamondBorderColor #0f2b5c
skinparam ActivityDiamondBackgroundColor #fff8e6
skinparam SwimlaneBorderColor #0f2b5c
skinparam SequenceLifeLineBorderColor #888888
skinparam ParticipantBorderColor #0f2b5c
skinparam ParticipantBackgroundColor #eef3fb
skinparam DatabaseBorderColor #0f2b5c
skinparam DatabaseBackgroundColor #eef3fb
skinparam NoteBorderColor #c28b18
skinparam NoteBackgroundColor #fff8e6
"""

# =============================================================================
# 1. USE CASE DIAGRAMS (one per actor)
# =============================================================================
USECASE_GUEST = f"""
@startuml
left to right direction
{STYLE}
title Use Case Diagram - Guest

actor "Guest" as G

rectangle "Mini Hotel Reservation System" {{
  usecase "View Rooms and Rates" as UC1
  usecase "View Photo Gallery" as UC2
  usecase "Check Room Availability" as UC3
  usecase "Make a Reservation" as UC4
  usecase "Upload Payment Proof" as UC5
  usecase "Track Reservation Status" as UC6
  usecase "Send an Inquiry" as UC7
}}

G --> UC1
G --> UC2
G --> UC3
G --> UC4
G --> UC6
G --> UC7
UC4 ..> UC5 : <<include>>
UC4 ..> UC3 : <<include>>
@enduml
"""

USECASE_RECEPTIONIST = f"""
@startuml
left to right direction
{STYLE}
title Use Case Diagram - Receptionist

actor "Receptionist" as R

rectangle "Mini Hotel Reservation System" {{
  usecase "Log In" as UC0
  usecase "View Reservations" as UC1
  usecase "Verify Payment" as UC2
  usecase "Approve or Decline Reservation" as UC3
  usecase "Check In Guest" as UC4
  usecase "Check Out Guest" as UC5
  usecase "Register Walk-in Guest" as UC6
  usecase "Update Room Status" as UC7
  usecase "Log Out" as UC8
}}

R --> UC0
R --> UC1
R --> UC3
R --> UC4
R --> UC5
R --> UC6
R --> UC7
R --> UC8
UC3 ..> UC2 : <<include>>
@enduml
"""

USECASE_ADMIN = f"""
@startuml
left to right direction
{STYLE}
title Use Case Diagram - Administrator

actor "Administrator" as A

rectangle "Mini Hotel Reservation System" {{
  usecase "Log In" as UC0
  usecase "Manage Rooms" as UC1
  usecase "Manage Gallery Photos" as UC2
  usecase "Manage Staff Accounts" as UC3
  usecase "Set Discount Rates" as UC4
  usecase "View Reports" as UC5
  usecase "View Activity Logs" as UC6
  usecase "Log Out" as UC7
}}

A --> UC0
A --> UC1
A --> UC2
A --> UC3
A --> UC4
A --> UC5
A --> UC6
A --> UC7
@enduml
"""

# =============================================================================
# 2. ACTIVITY DIAGRAMS (one per actor, actor vs. system swimlanes)
# =============================================================================
ACTIVITY_GUEST = f"""
@startuml
{STYLE}
title Activity Diagram - Guest

|Guest|
start
:Open the website;
:View rooms and gallery;
:Select a room and dates;
|System|
:Check room availability;
if (Room available?) then (yes)
  |Guest|
  :Fill in guest details;
  :Choose payment option;
  :Upload payment proof;
  :Submit reservation;
  |System|
  :Save reservation as Pending;
  :Show reference code;
  |Guest|
  :Track reservation status;
else (no)
  |System|
  :Show "Not available" message;
  |Guest|
  :Choose other dates or room;
endif
stop
@enduml
"""

ACTIVITY_RECEPTIONIST = f"""
@startuml
{STYLE}
title Activity Diagram - Receptionist

|Receptionist|
start
:Log in;
|System|
if (Valid account?) then (yes)
  :Show front desk dashboard;
  |Receptionist|
  :Open pending reservations;
  :Review payment proof;
  if (Payment valid?) then (yes)
    :Approve reservation;
    |System|
    :Mark as Confirmed;
    |Receptionist|
    :Check in guest on arrival;
    |System|
    :Mark room as Occupied;
    |Receptionist|
    :Check out guest;
    |System|
    :Mark room for cleaning;
  else (no)
    |Receptionist|
    :Decline reservation;
    |System|
    :Mark as Cancelled;
  endif
else (no)
  :Show login error;
endif
|Receptionist|
:Log out;
stop
@enduml
"""

ACTIVITY_ADMIN = f"""
@startuml
{STYLE}
title Activity Diagram - Administrator

|Administrator|
start
:Log in;
|System|
if (Valid admin account?) then (yes)
  :Show admin dashboard;
  |Administrator|
  :Choose a task;
  split
    :Add, edit, or delete rooms;
  split again
    :Add, edit, or delete gallery photos;
  split again
    :Manage staff accounts;
  split again
    :Update discount rates;
  split again
    :View reports and logs;
  end split
  |System|
  :Save changes;
  :Record activity log;
  :Show success message;
else (no)
  :Show login error;
endif
|Administrator|
:Log out;
stop
@enduml
"""

# =============================================================================
# 3. SEQUENCE DIAGRAMS (one per actor)
# =============================================================================
SEQUENCE_GUEST = f"""
@startuml
{STYLE}
title Sequence Diagram - Guest
autonumber

actor "Guest" as G
participant "Website" as W
participant "Server" as S
database "Database" as D

G -> W : Open website
W -> S : Request rooms and gallery
S -> D : Get rooms and photos
D --> S : Room and photo list
S --> W : Send data
W --> G : Show rooms and gallery

G -> W : Select room and dates
W -> S : Check availability
S -> D : Look up bookings
D --> S : Booking results
S --> W : Availability result
W --> G : Show available rooms

G -> W : Submit details and payment proof
W -> S : Send reservation
S -> D : Save reservation (Pending)
D --> S : Saved
S --> W : Reference code
W --> G : Show confirmation

G -> W : Enter reference code
W -> S : Track reservation
S -> D : Find reservation
D --> S : Reservation status
S --> W : Status
W --> G : Show status
@enduml
"""

SEQUENCE_RECEPTIONIST = f"""
@startuml
{STYLE}
title Sequence Diagram - Receptionist
autonumber

actor "Receptionist" as R
participant "Website" as W
participant "Server" as S
database "Database" as D

R -> W : Enter login details
W -> S : Send login
S -> D : Check account
D --> S : Account found
S --> W : Login success
W --> R : Show dashboard

R -> W : View pending reservations
W -> S : Request reservations
S -> D : Get reservations
D --> S : Reservation list
S --> W : Send list
W --> R : Show reservations

R -> W : Approve reservation
W -> S : Send approval
S -> D : Update status to Confirmed
D --> S : Updated
S --> W : Success
W --> R : Show confirmation

R -> W : Check in / Check out guest
W -> S : Send update
S -> D : Update reservation and room status
D --> S : Updated
S --> W : Success
W --> R : Show updated status
@enduml
"""

SEQUENCE_ADMIN = f"""
@startuml
{STYLE}
title Sequence Diagram - Administrator
autonumber

actor "Administrator" as A
participant "Website" as W
participant "Server" as S
database "Database" as D

A -> W : Enter login details
W -> S : Send login
S -> D : Check admin account
D --> S : Account found
S --> W : Login success
W --> A : Show admin dashboard

A -> W : Add / edit / delete room
W -> S : Send room details
S -> D : Save room changes
D --> S : Saved
S --> W : Success
W --> A : Show updated rooms

A -> W : Upload / edit / delete gallery photo
W -> S : Send photo details
S -> D : Save gallery changes
D --> S : Saved
S --> W : Success
W --> A : Show updated gallery

A -> W : Manage staff or discounts
W -> S : Send changes
S -> D : Save changes and activity log
D --> S : Saved
S --> W : Success
W --> A : Show confirmation

A -> W : View reports
W -> S : Request reports
S -> D : Get records
D --> S : Records
S --> W : Report data
W --> A : Show reports
@enduml
"""

DIAGRAMS = [
    ("1_UseCase_Guest.png", USECASE_GUEST),
    ("1_UseCase_Receptionist.png", USECASE_RECEPTIONIST),
    ("1_UseCase_Administrator.png", USECASE_ADMIN),
    ("2_Activity_Guest.png", ACTIVITY_GUEST),
    ("2_Activity_Receptionist.png", ACTIVITY_RECEPTIONIST),
    ("2_Activity_Administrator.png", ACTIVITY_ADMIN),
    ("3_Sequence_Guest.png", SEQUENCE_GUEST),
    ("3_Sequence_Receptionist.png", SEQUENCE_RECEPTIONIST),
    ("3_Sequence_Administrator.png", SEQUENCE_ADMIN),
]


def render(name, code):
    out = os.path.join(OUT_DIR, name)
    data = server.processes(code)
    with open(out, "wb") as f:
        f.write(data)
    print(f"Saved: {out} ({len(data)} bytes)")


if __name__ == "__main__":
    for name, code in DIAGRAMS:
        render(name, code)
    print("Done.")
