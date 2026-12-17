# -*- coding: utf-8 -*-
"""
Generate System Architecture Diagram:
- Web Server at the top
- Internet (Cloud) in the middle
- Computer & Mobile Devices at the bottom
- Database & Storage connected to Web Server
- Black and white / grayscale actual hardware images (not just flat vector icons)
- Minimal text, generalized labels, clear bidirectional arrows
Output: "new diags/System_Architecture_Diagram.png"
"""

import os
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from PIL import Image
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_FILE = os.path.join(ROOT, "new diags", "System_Architecture_Diagram.png")
ICON_DIR = os.path.join(ROOT, "scripts", "icons")

# Set up matplotlib figure (balanced portrait/landscape canvas)
fig, ax = plt.subplots(figsize=(10.5, 9.5), dpi=300)
fig.patch.set_facecolor('#FFFFFF')
ax.set_facecolor('#FFFFFF')
ax.set_xlim(0, 100)
ax.set_ylim(0, 100)
ax.axis('off')

# Title
ax.text(50, 96.5, "SYSTEM ARCHITECTURE DIAGRAM", color="#000000",
        fontsize=16, fontweight='bold', ha='center', va='center')
ax.plot([25, 75], [94.5, 94.5], color="#000000", lw=1.5)

def embed_image(filename, extent):
    path = os.path.join(ICON_DIR, filename)
    if os.path.exists(path):
        img = Image.open(path).convert('RGBA')
        ax.imshow(img, extent=extent, zorder=5, aspect='auto')

# ==============================================================================
# TOP TIER: SERVER & DATA (y = 70 to 90)
# ==============================================================================

# Web Server (Top Center)
# Box: x=[37, 63], y=[72, 91] (center x=50, center y=81.5)
box_server = FancyBboxPatch((37, 72), 26, 19, boxstyle="round,pad=0.3,rounding_size=1.0",
                            ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_server)
embed_image("bw_real_server.png", [44.0, 56.0, 79.5, 88.5])
ax.text(50, 75.2, "Web Server", color="#000000", fontsize=12, fontweight='bold', ha='center', va='center')

# Database (Top Left)
# Box: x=[8, 30], y=[73.5, 89.5] (center x=19, center y=81.5)
box_db = FancyBboxPatch((8, 73.5), 22, 16, boxstyle="round,pad=0.3,rounding_size=1.0",
                        ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_db)
embed_image("bw_real_database.png", [13.5, 24.5, 79.5, 87.5])
ax.text(19, 76.2, "Database", color="#000000", fontsize=11.5, fontweight='bold', ha='center', va='center')

# Storage (Top Right)
# Box: x=[70, 92], y=[73.5, 89.5] (center x=81, center y=81.5)
box_storage = FancyBboxPatch((70, 73.5), 22, 16, boxstyle="round,pad=0.3,rounding_size=1.0",
                             ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_storage)
embed_image("bw_real_storage.png", [75.5, 86.5, 79.5, 87.5])
ax.text(81, 76.2, "Storage", color="#000000", fontsize=11.5, fontweight='bold', ha='center', va='center')

# ==============================================================================
# MIDDLE TIER: INTERNET (CLOUD) (y = 41 to 58)
# ==============================================================================

# Internet (Cloud) (Center)
# Box: x=[33, 67], y=[41, 58] (center x=50, center y=49.5)
box_cloud = FancyBboxPatch((33, 41), 34, 17, boxstyle="round,pad=0.3,rounding_size=1.0",
                           ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_cloud)
embed_image("bw_real_cloud.png", [41.5, 58.5, 47.5, 56.5])
ax.text(50, 44.2, "Internet (Cloud)", color="#000000", fontsize=12, fontweight='bold', ha='center', va='center')

# ==============================================================================
# BOTTOM TIER: CLIENT DEVICES (y = 9 to 27)
# ==============================================================================

# Computer (Bottom Left)
# Box: x=[14, 40], y=[9, 27] (center x=27, center y=18)
box_pc = FancyBboxPatch((14, 9), 26, 18, boxstyle="round,pad=0.3,rounding_size=1.0",
                        ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_pc)
embed_image("bw_real_pc.png", [21.5, 32.5, 16.5, 25.0])
ax.text(27, 12.2, "Computer", color="#000000", fontsize=12, fontweight='bold', ha='center', va='center')

# Mobile Devices (Bottom Right)
# Box: x=[60, 86], y=[9, 27] (center x=73, center y=18)
box_mobile = FancyBboxPatch((60, 9), 26, 18, boxstyle="round,pad=0.3,rounding_size=1.0",
                            ec="#000000", fc="#FFFFFF", lw=1.8, zorder=3)
ax.add_patch(box_mobile)
embed_image("bw_real_mobile.png", [67.5, 78.5, 16.5, 25.0])
ax.text(73, 12.2, "Mobile Devices", color="#000000", fontsize=12, fontweight='bold', ha='center', va='center')

# ==============================================================================
# CONNECTING ARROWS (BIDIRECTIONAL, SHARP & CLEAN)
# ==============================================================================
arrow_style = dict(arrowstyle="<|-|>", lw=2.0, color="#000000", mutation_scale=16)

# Database <---> Web Server (horizontal)
ax.annotate("", xy=(30, 81.5), xytext=(37, 81.5), arrowprops=arrow_style, zorder=2)

# Web Server <---> Storage (horizontal)
ax.annotate("", xy=(63, 81.5), xytext=(70, 81.5), arrowprops=arrow_style, zorder=2)

# Web Server <---> Internet (Cloud) (vertical)
ax.annotate("", xy=(50, 72), xytext=(50, 58), arrowprops=arrow_style, zorder=2)

# Internet (Cloud) <---> Computer (diagonal)
ax.annotate("", xy=(41, 41), xytext=(27, 27), arrowprops=arrow_style, zorder=2)

# Internet (Cloud) <---> Mobile Devices (diagonal)
ax.annotate("", xy=(59, 41), xytext=(73, 27), arrowprops=arrow_style, zorder=2)

# Save figure
plt.tight_layout()
plt.savefig(OUT_FILE, dpi=300, facecolor='#FFFFFF', bbox_inches='tight')
plt.close()

print(f"Updated System Architecture Diagram generated: {OUT_FILE}")
