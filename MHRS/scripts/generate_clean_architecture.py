# -*- coding: utf-8 -*-
"""
Generate a professional, human-designed System Architecture Diagram
for ISAT U Dumangas Campus Mini Hotel Reservation System (iReserba).
Uses actual equipment/cloud/server/database PNG graphics with clear networking connectors.
Saves to 'new diags/System_Architecture_Diagram.png' (and updates Figure_7).
"""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle
from PIL import Image
import os

# Output directory
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "new diags")
os.makedirs(OUT_DIR, exist_ok=True)
OUT_FILE = os.path.join(OUT_DIR, "System_Architecture_Diagram.png")

fig, ax = plt.subplots(figsize=(16, 12), dpi=300)
ax.set_xlim(0, 100)
ax.set_ylim(0, 100)
ax.axis('off')

# Clean neutral canvas background
bg = FancyBboxPatch((0, 0), 100, 100, boxstyle="square,pad=0", ec="none", fc="#F8FAFC")
ax.add_patch(bg)

# Professional Institutional Header Bar
header_bg = FancyBboxPatch((2, 91.5), 96, 7.2, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#0A2540", fc="#0A2540")
ax.add_patch(header_bg)

# Embed ISAT U Logo
logo_path = os.path.join(ROOT, 'images', 'logo.png')
if os.path.exists(logo_path):
    try:
        logo_img = Image.open(logo_path)
        ax.imshow(logo_img, extent=[3.5, 7.5, 92.2, 97.8], zorder=10)
    except Exception:
        pass

ax.text(51, 95.7, "ISAT U Dumangas Campus — Mini Hotel Reservation System",
        color="#FFFFFF", fontsize=15, fontweight='bold', ha='center', va='center', family='sans-serif')
ax.text(51, 93.2, "Three-Tier System Architecture & Network Infrastructure Diagram",
        color="#FACC15", fontsize=11, fontweight='semibold', ha='center', va='center', family='sans-serif')

def embed_icon(name, extent):
    path = os.path.join(ROOT, 'scripts', 'icons', f"{name}.png")
    if os.path.exists(path):
        try:
            im = Image.open(path)
            ax.imshow(im, extent=extent, zorder=10)
            return True
        except Exception:
            pass
    return False

# ==============================================================================
# TIER 1: CLIENT PRESENTATION TIER (USER DEVICES & BROWSERS)
# ==============================================================================
t1_box = FancyBboxPatch((3, 67.5), 94, 22.5, boxstyle="round,pad=0.5,rounding_size=1.0", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(t1_box)

# Tier Badge
t1_badge = FancyBboxPatch((4.5, 86.8), 26, 2.7, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#1E3A8A", fc="#1E3A8A")
ax.add_patch(t1_badge)
ax.text(17.5, 88.1, "TIER 1: PRESENTATION TIER (CLIENT)", color="#FFFFFF", fontsize=8.5, fontweight='bold', ha='center', va='center')

# Device Card A: Guest Workstations / Laptops
d1 = FancyBboxPatch((5, 69), 28, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(d1)
embed_icon('laptop', [7.5, 14.5, 76, 83])
ax.text(16, 81.2, "Guest Clients", color="#0F2B5C", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(16, 79.2, "(Laptops & PCs)", color="#475569", fontsize=8.5, fontweight='medium', ha='left', va='center')
ax.text(6.5, 73.5, "• Room Showcase & Calendar Availability\n• GCash / Bank Deposit Submission\n• Reference Code Booking Tracker\n• Interactive Photo Gallery with Zoom", 
        color="#1E293B", fontsize=7.8, ha='left', va='center', linespacing=1.35)

# Device Card B: Mobile & Tablet Devices
d2 = FancyBboxPatch((36, 69), 28, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(d2)
embed_icon('mobile', [38.5, 44.5, 75.8, 83.2])
ax.text(46, 81.2, "Mobile & Tablet", color="#0F2B5C", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(46, 79.2, "(iOS & Android)", color="#475569", fontsize=8.5, fontweight='medium', ha='left', va='center')
ax.text(37.5, 73.5, "• Mobile-Responsive Bootstrap 5 UI\n• Touch-Optimized Date Range Picker\n• Direct Camera Payment Slip Upload\n• On-the-Go Booking Verification", 
        color="#1E293B", fontsize=7.8, ha='left', va='center', linespacing=1.35)

# Device Card C: Campus Workstations (Staff & Admin)
d3 = FancyBboxPatch((67, 69), 28, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(d3)
embed_icon('desktop', [69.2, 75.8, 76, 83])
ax.text(77, 81.2, "Staff & Admin Terminals", color="#0F2B5C", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(77, 79.2, "(Front Desk Workstations)", color="#475569", fontsize=8.5, fontweight='medium', ha='left', va='center')
ax.text(68.5, 73.5, "• Front Desk Shift Portal & Walk-in Wizard\n• GCash Proof Verification & Check-in\n• Executive Dashboard & KPI Metrics\n• Room Catalog & Gallery Management", 
        color="#1E293B", fontsize=7.8, ha='left', va='center', linespacing=1.35)

# ==============================================================================
# NETWORK & PROTOCOL BUS (BETWEEN TIER 1 & TIER 2)
# ==============================================================================
ax.annotate("", xy=(50, 60.5), xytext=(50, 67.5),
            arrowprops=dict(arrowstyle="<|-|>", lw=2, color="#0F2B5C", mutation_scale=14))

net_box = FancyBboxPatch((15, 62), 70, 3.8, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#F59E0B", fc="#FEF3C7", lw=1.3)
ax.add_patch(net_box)
embed_icon('internet', [16.5, 20.2, 62.3, 65.5])
ax.text(51, 63.9, "Secure HTTPS / TLS 1.3  •  University Campus LAN  •  RESTful JSON API Communication",
        color="#92400E", fontsize=9, fontweight='bold', ha='center', va='center')

# ==============================================================================
# TIER 2: APPLICATION & WEB SERVER TIER (LOGIC & CONTROLLERS)
# ==============================================================================
t2_box = FancyBboxPatch((3, 31), 94, 28, boxstyle="round,pad=0.5,rounding_size=1.0", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(t2_box)

t2_badge = FancyBboxPatch((4.5, 55.7), 28, 2.7, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#059669", fc="#059669")
ax.add_patch(t2_badge)
ax.text(18.5, 57.0, "TIER 2: APPLICATION & WEB SERVER TIER", color="#FFFFFF", fontsize=8.5, fontweight='bold', ha='center', va='center')

# Left Server Box: Apache & PHP Runtime
srv_box = FancyBboxPatch((5, 32.5), 23, 22.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#6EE7B7", fc="#ECFDF5", lw=1.2)
ax.add_patch(srv_box)
embed_icon('server', [12.5, 20.5, 45.5, 53.5])
ax.text(16.5, 43.5, "Web Server Engine", color="#065F46", fontsize=10.5, fontweight='bold', ha='center', va='center')
ax.text(16.5, 41.5, "Apache 2.4 / PHP 8.2", color="#047857", fontsize=9, fontweight='semibold', ha='center', va='center')
ax.text(6.5, 36.2, "• Hostinger Cloud Web Hosting\n• Mirrored XAMPP Local Deployment\n• URL Rewrite & Central API Router\n• Server-Side Form Sanitation", 
        color="#064E3B", fontsize=7.6, ha='left', va='center', linespacing=1.35)

# Right Logic Box: Modular Business Logic Controllers
logic_box = FancyBboxPatch((30, 32.5), 65, 22.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#BAE6FD", fc="#F0F9FF", lw=1.2)
ax.add_patch(logic_box)
ax.text(62.5, 52.8, "Core Business Logic Controllers & Native PHP API Gateway", color="#0369A1", fontsize=10.5, fontweight='bold', ha='center', va='center')

# Controller Blocks
controllers = [
    ("api/index.php\nCentral API Gateway", "#EFF6FF", "#3B82F6", 32, 44),
    ("Reservations Engine\nFCFS & Overlap Checker", "#FEF3C7", "#D97706", 48, 44),
    ("Room Inventory\nCatalog & Status Rules", "#ECFDF5", "#059669", 64, 44),
    ("RBAC & Security\nGuest/Desk/Admin Auth", "#FAF5FF", "#9333EA", 80, 44),
    ("Gallery Manager\nPhoto CRUD & Uploads", "#FEF2F2", "#DC2626", 32, 35),
    ("Discount Policy\nInstitutional Matrices", "#FFFBEB", "#B45309", 48, 35),
    ("Audit Trail\nSystem Security Logger", "#F1F5F9", "#475569", 64, 35),
    ("Reports & Analytics\nFinancial & Occupancy", "#F0FDF4", "#16A34A", 80, 35)
]

for label, bg_color, border_color, bx, by in controllers:
    c_patch = FancyBboxPatch((bx, by), 14, 6.5, boxstyle="round,pad=0.2,rounding_size=0.4", ec=border_color, fc=bg_color, lw=1.1)
    ax.add_patch(c_patch)
    ax.text(bx + 7, by + 3.25, label, color="#0F172A", fontsize=7.2, fontweight='bold', ha='center', va='center', linespacing=1.2)

# ==============================================================================
# DATABASE CONNECTION BUS (BETWEEN TIER 2 & TIER 3)
# ==============================================================================
ax.annotate("", xy=(50, 24.5), xytext=(50, 31.0),
            arrowprops=dict(arrowstyle="<|-|>", lw=2, color="#0F2B5C", mutation_scale=14))

db_bus = FancyBboxPatch((20, 25.8), 60, 3.6, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#818CF8", fc="#EEF2FF", lw=1.3)
ax.add_patch(db_bus)
embed_icon('api', [21.5, 25.0, 26.0, 29.2])
ax.text(51, 27.6, "PDO MySQL Driver  •  TCP Port 3306  •  Prepared SQL Statements  •  ACID Transactions",
        color="#3730A3", fontsize=8.5, fontweight='bold', ha='center', va='center')

# ==============================================================================
# TIER 3: DATA STORAGE & SERVICES TIER (DATABASE & ASSETS)
# ==============================================================================
t3_box = FancyBboxPatch((3, 2), 94, 21.5, boxstyle="round,pad=0.5,rounding_size=1.0", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(t3_box)

t3_badge = FancyBboxPatch((4.5, 20.0), 28, 2.7, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#7C3AED", fc="#7C3AED")
ax.add_patch(t3_badge)
ax.text(18.5, 21.3, "TIER 3: DATABASE & STORAGE TIER", color="#FFFFFF", fontsize=8.5, fontweight='bold', ha='center', va='center')

# Component A: MySQL Relational Database
db_card = FancyBboxPatch((5, 3.2), 36, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#C4B5FD", fc="#FAF5FF", lw=1.2)
ax.add_patch(db_card)
embed_icon('database', [7.2, 13.8, 11.8, 18.2])
ax.text(15.5, 16.8, "MySQL 8.0 Database", color="#5B21B6", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(15.5, 15.0, "Schema: mhrs_db (InnoDB Engine)", color="#7C3AED", fontsize=8, fontweight='medium', ha='left', va='center')
ax.text(6.5, 8.5, "• rooms (Catalog, rates, amenities & gallery JSON)\n• reservations (Booking state, balance, payment)\n• gallery (Facilities showcase photos & display order)\n• staff (RBAC accounts, duty shifts & credentials)\n• discount_settings & audit_logs (Traceability)", 
        color="#1E293B", fontsize=7.2, ha='left', va='center', linespacing=1.35)
ax.text(23, 4.3, "utf8mb4_unicode_ci  •  Referential Integrity  •  Indexed Search", 
        color="#6D28D9", fontsize=6.8, ha='center', va='center', style='italic')

# Component B: Persistent File & Image Storage
fs_card = FancyBboxPatch((43, 3.2), 27, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#FDBA74", fc="#FFF7ED", lw=1.2)
ax.add_patch(fs_card)
embed_icon('storage', [44.8, 51.3, 11.8, 18.2])
ax.text(52.8, 16.8, "Media File Storage", color="#C2410C", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(52.8, 15.0, "Server File System Storage", color="#EA580C", fontsize=8, fontweight='medium', ha='left', va='center')
ax.text(44.5, 8.5, "• uploads/gallery/ (Showcase photos)\n• uploads/rooms/ (Room image assets)\n• uploads/receipts/ (GCash deposit slips)\n• images/ (Brand logos & static templates)", 
        color="#431407", fontsize=7.2, ha='left', va='center', linespacing=1.35)
ax.text(56.5, 4.3, "MIME Validation  •  15MB Max Size Cap", 
        color="#9A3412", fontsize=6.8, ha='center', va='center', style='italic')

# Component C: External Cloud & Payment Services
ext_card = FancyBboxPatch((72, 3.2), 23, 16.5, boxstyle="round,pad=0.4,rounding_size=0.6", ec="#86EFAC", fc="#F0FDF4", lw=1.2)
ax.add_patch(ext_card)
embed_icon('cloud', [73.5, 79.8, 11.8, 18.0])
ax.text(81.2, 16.8, "External Services", color="#15803D", fontsize=11, fontweight='bold', ha='left', va='center')
ax.text(81.2, 15.0, "Third-Party Integration", color="#16A34A", fontsize=8, fontweight='medium', ha='left', va='center')
ax.text(73.5, 8.5, "• GCash Mobile Payment Gateway\n• Hostinger Cloud Platform\n• cPanel & Remote phpMyAdmin\n• University SMTP Mail Gateway", 
        color="#14532D", fontsize=7.2, ha='left', va='center', linespacing=1.35)
ax.text(83.5, 4.3, "HTTPS Webhook & API Verification", 
        color="#15803D", fontsize=6.8, ha='center', va='center', style='italic')

plt.tight_layout()
plt.savefig(OUT_FILE, dpi=300, bbox_inches='tight')
plt.close()

print(f"Architecture Diagram successfully created: {OUT_FILE}")
