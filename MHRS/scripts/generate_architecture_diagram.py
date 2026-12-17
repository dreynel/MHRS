import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, Circle, Polygon, Rectangle
import numpy as np
from PIL import Image
import os

fig, ax = plt.subplots(figsize=(16, 11), dpi=300)
ax.set_xlim(0, 100)
ax.set_ylim(0, 100)
ax.axis('off')

# Background
bg = FancyBboxPatch((0, 0), 100, 100, boxstyle="square,pad=0", ec="none", fc="#F8FAFC")
ax.add_patch(bg)

# Institutional Header Banner
header_box = FancyBboxPatch((2, 91), 96, 7.5, boxstyle="round,pad=0.5,rounding_size=1.0", ec="#002B66", fc="#002B66", lw=1.5)
ax.add_patch(header_box)

ax.text(50, 95.5, "iReserba: Web-Based Registration and Reservation System", 
        color="#FFFFFF", fontsize=17, fontweight='bold', ha='center', va='center', family='sans-serif')
ax.text(50, 92.5, "ISAT U Dumangas Campus Mini Hotel — Three-Tier System Architecture Diagram", 
        color="#FDE047", fontsize=12, fontweight='semibold', ha='center', va='center', family='sans-serif')

# Load and embed logo if present
if os.path.exists('images/logo.png'):
    try:
        logo_img = Image.open('images/logo.png')
        ax.imshow(logo_img, extent=[3.5, 7.5, 91.5, 97.5], zorder=10)
    except Exception:
        pass

# ==============================================================================
# TIER 1: CLIENT PRESENTATION TIER (TOP)
# ==============================================================================
tier1_bg = FancyBboxPatch((3, 67), 94, 21.5, boxstyle="round,pad=0.6,rounding_size=1.2", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(tier1_bg)

# Tier label badge
badge1 = FancyBboxPatch((4.5, 84.8), 28, 3.2, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#1E3A8A", fc="#1E3A8A")
ax.add_patch(badge1)
ax.text(18.5, 86.4, "TIER 1: CLIENT PRESENTATION TIER", color="#FFFFFF", fontsize=9.5, fontweight='bold', ha='center', va='center')

# Device Card 1: Desktop / Laptop (Guest, Staff, Admin)
c1_box = FancyBboxPatch((5, 68.5), 28, 15, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(c1_box)

# Draw Laptop graphic (shifted left to 7.5 for better text room)
laptop_screen = FancyBboxPatch((7.5, 74.5), 10.5, 7.2, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#1E293B", fc="#0F172A", lw=1.5)
ax.add_patch(laptop_screen)
laptop_display = Rectangle((8.2, 75.2), 9.1, 5.8, ec="none", fc="#0284C7")
ax.add_patch(laptop_display)
ax.text(12.75, 78.1, "iReserba Web", color="#FFFFFF", fontsize=6.5, fontweight='bold', ha='center', va='center')
laptop_base = Polygon([(6.2, 74.5), (19.8, 74.5), (20.8, 73.6), (5.2, 73.6)], ec="#1E293B", fc="#CBD5E1", lw=1.2)
ax.add_patch(laptop_base)

ax.text(20.5, 79, "Guest & Visitors", color="#002B66", fontsize=9.2, fontweight='bold', ha='left', va='center')
ax.text(20.5, 76.5, "• View Rooms & Calendar\n• Reserve & GCash Deposit\n• Track Reference Code", color="#334155", fontsize=7.5, ha='left', va='top')
ax.text(19, 70, "Laptops / Personal Computers (Chrome, Edge, Safari)", color="#64748B", fontsize=7, ha='center', va='center', style='italic')

# Device Card 2: Smartphone / Tablet (Mobile Guests & On-the-go Staff)
c2_box = FancyBboxPatch((36, 68.5), 28, 15, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(c2_box)

# Draw Smartphone graphic
phone_body = FancyBboxPatch((40.5, 73.6), 5, 8.8, boxstyle="round,pad=0.2,rounding_size=0.5", ec="#1E293B", fc="#0F172A", lw=1.5)
ax.add_patch(phone_body)
phone_screen = Rectangle((41.0, 74.5), 4.0, 7.0, ec="none", fc="#0284C7")
ax.add_patch(phone_screen)
ax.text(43.0, 78.0, "Mobile\nUI", color="#FFFFFF", fontsize=6, fontweight='bold', ha='center', va='center')
phone_btn = Circle((43.0, 74.0), 0.35, ec="#64748B", fc="#334155")
ax.add_patch(phone_btn)

ax.text(47.5, 79, "Mobile / Tablet Devices", color="#002B66", fontsize=9.2, fontweight='bold', ha='left', va='center')
ax.text(47.5, 76.5, "• Mobile Responsive UI\n• Touch Calendar Booking\n• Instant GCash Payment", color="#334155", fontsize=7.5, ha='left', va='top')
ax.text(50, 70, "iOS & Android Mobile Browsers (Bootstrap 5.3 Responsive)", color="#64748B", fontsize=7, ha='center', va='center', style='italic')

# Device Card 3: Front Desk Workstation & Admin PC
c3_box = FancyBboxPatch((67, 68.5), 28, 15, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#93C5FD", fc="#F0F7FF", lw=1.2)
ax.add_patch(c3_box)

# Draw Desktop Monitor graphic (shifted left to 68.5 for comfortable text breathing room)
mon_screen = FancyBboxPatch((68.5, 75.5), 8.5, 6.5, boxstyle="round,pad=0.2,rounding_size=0.3", ec="#1E293B", fc="#0F172A", lw=1.5)
ax.add_patch(mon_screen)
mon_disp = Rectangle((69.1, 76.1), 7.3, 5.3, ec="none", fc="#059669")
ax.add_patch(mon_disp)
ax.text(72.75, 78.75, "Admin\nSuite", color="#FFFFFF", fontsize=6, fontweight='bold', ha='center', va='center')
mon_stand = Rectangle((72.3, 74.2), 0.9, 1.3, ec="#1E293B", fc="#64748B")
ax.add_patch(mon_stand)
mon_foot = FancyBboxPatch((71.0, 73.8), 3.5, 0.5, boxstyle="round,pad=0.1", ec="#1E293B", fc="#475569")
ax.add_patch(mon_foot)

ax.text(78.5, 79, "Staff & Admin Operations", color="#002B66", fontsize=9.0, fontweight='bold', ha='left', va='center')
ax.text(78.5, 76.5, "• Front Desk Live Hub\n• Verify Deposit & Approve\n• Dropzone & Room CRUD", color="#334155", fontsize=7.5, ha='left', va='top')
ax.text(81, 70, "Campus Workstations & Admin Suites (Secure Session RBAC)", color="#64748B", fontsize=7, ha='center', va='center', style='italic')

# ==============================================================================
# NETWORK CONNECTOR (TIER 1 -> TIER 2)
# ==============================================================================
ax.annotate("", xy=(50, 60.5), xytext=(50, 66.8),
            arrowprops=dict(arrowstyle="-|>", lw=2, color="#002B66", mutation_scale=15))
ax.annotate("", xy=(50, 66.8), xytext=(50, 60.5),
            arrowprops=dict(arrowstyle="-|>", lw=2, color="#002B66", mutation_scale=15))

# Perfectly proportioned badge (width=58) enclosing full HTTPS description
net_badge = FancyBboxPatch((21, 62.0), 58, 3.2, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#D97706", fc="#FEF3C7")
ax.add_patch(net_badge)
ax.text(50, 63.6, "Secure HTTPS (TLS 1.3) / University Intranet (LAN) / RESTful JSON API", 
        color="#92400E", fontsize=8.2, fontweight='bold', ha='center', va='center')

# ==============================================================================
# TIER 2: APPLICATION & WEB SERVER TIER (MIDDLE)
# ==============================================================================
tier2_bg = FancyBboxPatch((3, 33), 94, 27, boxstyle="round,pad=0.6,rounding_size=1.2", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(tier2_bg)

badge2 = FancyBboxPatch((4.5, 56.8), 34, 3.2, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#047857", fc="#047857")
ax.add_patch(badge2)
ax.text(21.5, 58.4, "TIER 2: APPLICATION & WEB SERVER TIER", color="#FFFFFF", fontsize=9.5, fontweight='bold', ha='center', va='center')

# Web Server & Runtime Box
ws_box = FancyBboxPatch((5, 34.5), 23, 21, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#A7F3D0", fc="#ECFDF5", lw=1.2)
ax.add_patch(ws_box)

# Draw Server Rack graphic
for sy in [50, 46, 42]:
    rack = FancyBboxPatch((8, sy), 17, 3.2, boxstyle="round,pad=0.1,rounding_size=0.3", ec="#1E293B", fc="#1E293B")
    ax.add_patch(rack)
    ax.add_patch(Circle((9.5, sy + 1.6), 0.35, fc="#22C55E", ec="none"))
    ax.add_patch(Circle((11, sy + 1.6), 0.35, fc="#38BDF8", ec="none"))
    ax.add_patch(Circle((12.5, sy + 1.6), 0.35, fc="#F59E0B", ec="none"))
    ax.add_patch(Rectangle((15, sy + 0.8), 8.5, 1.5, fc="#334155", ec="none"))

ax.text(16.5, 39, "Apache 2.4 / PHP 8.2", color="#065F46", fontsize=10.5, fontweight='bold', ha='center', va='center')
ax.text(16.5, 36.5, "Apache Web Server Engine\nNative PHP 8.2 Runtime Handler\nURL Rewrite & Routing Gateway", color="#047857", fontsize=7.5, ha='center', va='center')

# Application Business Logic Engine Box (Right of Server)
app_box = FancyBboxPatch((30, 34.5), 65, 21, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#BAE6FD", fc="#F0F9FF", lw=1.2)
ax.add_patch(app_box)

ax.text(62.5, 52.8, "iReserba Core Application Business Logic & Controllers", color="#0369A1", fontsize=11, fontweight='bold', ha='center', va='center')

# Sub-modules inside App Box
modules = [
    ("api/index.php\nCentral API Router", "#E0F2FE", "#0284C7"),
    ("Reservations Engine\nFCFS & Overlap Rule", "#FEF3C7", "#D97706"),
    ("Room Registry\nDropzone & Inventory", "#DCFCE7", "#16A34A"),
    ("Auth & RBAC\nLevel 1, 2, 3 Access", "#F3E8FF", "#9333EA"),
    ("Live Calendar Hub\nRoom Occupancy Map", "#FCE7F3", "#DB2777"),
    ("Discount Policy\nFaculty / Student Matrix", "#FEF9C3", "#CA8A04"),
    ("Audit Trail Logger\nSecurity Logs & History", "#F1F5F9", "#475569"),
    ("Report Generator\nCSV & Print Analytics", "#E2E8F0", "#334155"),
]

for idx, (mod_title, mod_bg, mod_border) in enumerate(modules):
    col = idx % 4
    row = idx // 4
    mx = 32 + col * 15.5
    my = 44 - row * 7.5
    m_patch = FancyBboxPatch((mx, my), 14, 6.2, boxstyle="round,pad=0.3,rounding_size=0.5", ec=mod_border, fc=mod_bg, lw=1.1)
    ax.add_patch(m_patch)
    ax.text(mx + 7, my + 3.1, mod_title, color="#0F172A", fontsize=7.2, fontweight='bold', ha='center', va='center')

# ==============================================================================
# NETWORK CONNECTOR (TIER 2 -> TIER 3)
# ==============================================================================
ax.annotate("", xy=(50, 25.5), xytext=(50, 32.5),
            arrowprops=dict(arrowstyle="-|>", lw=2, color="#002B66", mutation_scale=15))
ax.annotate("", xy=(50, 32.5), xytext=(50, 25.5),
            arrowprops=dict(arrowstyle="-|>", lw=2, color="#002B66", mutation_scale=15))

# Perfectly proportioned badge (width=54) placed cleanly between Tier 2 & Tier 3
db_conn_badge = FancyBboxPatch((23, 27.4), 54, 3.2, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#4338CA", fc="#EEF2FF")
ax.add_patch(db_conn_badge)
ax.text(50, 29.0, "PDO MySQL Driver / TCP Port 3306 / Prepared Statements", 
        color="#3730A3", fontsize=8.2, fontweight='bold', ha='center', va='center')

# ==============================================================================
# TIER 3: DATA STORAGE & EXTERNAL SERVICES TIER (BOTTOM)
# ==============================================================================
tier3_bg = FancyBboxPatch((3, 2.5), 94, 22.0, boxstyle="round,pad=0.6,rounding_size=1.2", ec="#CBD5E1", fc="#FFFFFF", lw=1.5)
ax.add_patch(tier3_bg)

badge3 = FancyBboxPatch((4.5, 21.0), 34, 3.0, boxstyle="round,pad=0.3,rounding_size=0.6", ec="#7C3AED", fc="#7C3AED")
ax.add_patch(badge3)
ax.text(21.5, 22.5, "TIER 3: DATABASE & STORAGE TIER", color="#FFFFFF", fontsize=9.5, fontweight='bold', ha='center', va='center')

# Database Card (MySQL 8.0)
db_box = FancyBboxPatch((5, 3.8), 36, 16.5, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#C4B5FD", fc="#FAF5FF", lw=1.2)
ax.add_patch(db_box)

# Draw Database Cylinder graphic
def draw_cylinder(cx, cy, cw, ch):
    e1 = patches.Ellipse((cx, cy + 1), cw, 2, fc="#7C3AED", ec="#4C1D95", lw=1.2)
    r = patches.Rectangle((cx - cw/2, cy + 1), cw, ch, fc="#8B5CF6", ec="none")
    l1 = patches.ConnectionPatch((cx - cw/2, cy + 1), (cx - cw/2, cy + 1 + ch), "data", "data", ec="#4C1D95", lw=1.2)
    l2 = patches.ConnectionPatch((cx + cw/2, cy + 1), (cx + cw/2, cy + 1 + ch), "data", "data", ec="#4C1D95", lw=1.2)
    e2 = patches.Ellipse((cx, cy + 1 + ch), cw, 2, fc="#DDD6FE", ec="#4C1D95", lw=1.2)
    ax.add_patch(r)
    ax.add_patch(e1)
    ax.add_patch(l1)
    ax.add_patch(l2)
    ax.add_patch(e2)

draw_cylinder(11, 6.2, 8, 6.5)
ax.text(11, 9.8, "MySQL\n8.0", color="#FFFFFF", fontsize=7.5, fontweight='bold', ha='center', va='center')

ax.text(17, 16.8, "MySQL 8.0 Database (mhrs_db)", color="#5B21B6", fontsize=10.5, fontweight='bold', ha='left', va='center')
ax.text(17, 12.6, "• rooms (Accommodations & JSON photos)\n• reservations (Booking state & payment)\n• staff (RBAC accounts & duty shift)\n• discount_settings (Institutional rates)\n• audit_logs & inquiries (Security trails)", color="#334155", fontsize=7.5, ha='left', va='center')
ax.text(23, 5.0, "InnoDB Engine • utf8mb4_unicode_ci • Foreign Key Integrity", color="#6D28D9", fontsize=7, ha='center', va='center', style='italic')

# Persistent File Storage Card
fs_box = FancyBboxPatch((43, 3.8), 26, 16.5, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#FED7AA", fc="#FFF7ED", lw=1.2)
ax.add_patch(fs_box)

# Folder graphics
f1 = FancyBboxPatch((45.5, 12.0), 6, 4.2, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#C2410C", fc="#FB923C")
ax.add_patch(f1)
ax.text(48.5, 14.1, "IMG", color="#FFFFFF", fontsize=6.5, fontweight='bold', ha='center', va='center')

f2 = FancyBboxPatch((45.5, 6.5), 6, 4.2, boxstyle="round,pad=0.2,rounding_size=0.4", ec="#C2410C", fc="#FB923C")
ax.add_patch(f2)
ax.text(48.5, 8.6, "PDF", color="#FFFFFF", fontsize=6.5, fontweight='bold', ha='center', va='center')

ax.text(53, 16.8, "Persistent Media Storage", color="#C2410C", fontsize=10.5, fontweight='bold', ha='left', va='center')
ax.text(53, 13.8, "uploads/rooms/\n• High-res room photos\n• Dropzone uploaded assets", color="#431407", fontsize=7.2, ha='left', va='top')
ax.text(53, 9.2, "uploads/receipts/\n• GCash deposit slips\n• Bank deposit verification", color="#431407", fontsize=7.2, ha='left', va='top')
ax.text(56, 5.0, "Server File System Storage", color="#9A3412", fontsize=7, ha='center', va='center', style='italic')

# External Services Card (GCash & Cloud Hostinger)
ext_box = FancyBboxPatch((71, 3.8), 24, 16.5, boxstyle="round,pad=0.4,rounding_size=0.8", ec="#86EFAC", fc="#F0FDF4", lw=1.2)
ax.add_patch(ext_box)

cl1 = Circle((75.5, 13.5), 2.2, fc="#22C55E", ec="#15803D", lw=1.2)
ax.add_patch(cl1)
ax.text(75.5, 13.5, "GCash", color="#FFFFFF", fontsize=6, fontweight='bold', ha='center', va='center')

ax.text(79.5, 16.8, "External Services", color="#15803D", fontsize=10.5, fontweight='bold', ha='left', va='center')
ax.text(79.5, 14.0, "• GCash Mobile Payment\n  (QR Code Gateway)\n• Hostinger Cloud Platform\n  (cPanel / phpMyAdmin)\n• SMTP Institutional Mail", color="#166534", fontsize=7.2, ha='left', va='top')
ax.text(83, 5.0, "Production Hosting & APIs", color="#15803D", fontsize=7, ha='center', va='center', style='italic')

plt.tight_layout()
out_file = 'Documentation/diagrams/Figure_7_System_Architecture.png'
plt.savefig(out_file, dpi=300, bbox_inches='tight')
plt.close()

print(f"System Architecture Diagram successfully saved to {out_file}!")
