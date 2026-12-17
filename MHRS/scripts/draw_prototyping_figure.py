# -*- coding: utf-8 -*-
"""
Generate Prototyping SDLC Model Diagram for iReserba: Web-Based Registration and Reservation System
for ISAT U Dumangas Campus Mini Hotel and Function Hall (MHRS)
"""
import os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def draw_prototyping_model(output_png, output_svg=None):
    # Designed at 10.5 x 6.8 inches for crisp bond paper printing (300 DPI)
    fig, ax = plt.subplots(figsize=(10.5, 6.8), dpi=300)
    ax.set_xlim(0, 105)
    ax.set_ylim(0, 68)
    ax.axis('off')

    font_family = 'Times New Roman'
    fig.patch.set_facecolor('#FFFFFF')

    # Main outer banner
    banner = patches.FancyBboxPatch(
        (3, 59), 99, 6.5, boxstyle="round,pad=0.2,rounding_size=0.8",
        facecolor="#1E293B", edgecolor="#0F172A", lw=1.2
    )
    ax.add_patch(banner)
    ax.text(52.5, 62.2, "PROTOTYPING SOFTWARE DEVELOPMENT LIFE CYCLE (SDLC) MODEL",
            ha='center', va='center', fontfamily=font_family, fontsize=12.5, fontweight='bold', color="#FFFFFF")

    # =========================================================================
    # PHASE CARDS CONFIGURATION (Grid: C1/C7 @ 3-23, C2/C6 @ 28.5-48.5, C3/C5 @ 56.5-76.5, C4 @ 81.5-101.5)
    # =========================================================================
    cw = 20.0
    ch = 14.5

    phases = [
        # (id, title, x, y, bg_color, border_color, badge_color, bullets)
        (
            1, "1. Requirements\nGathering",
            3.0, 41, "#EBF5FB", "#2980B9", "#2980B9",
            [
                "• Consult ISAT U hotel admin & staff",
                "• Review paper logbooks & walk-ins",
                "• Identify reservation & payment issues"
            ]
        ),
        (
            2, "2. Quick Design",
            28.5, 41, "#E8F8F5", "#16A085", "#16A085",
            [
                "• Design MySQL database schema",
                "• Wireframe card-based room selection",
                "• Layout calendar & GCash QR payment"
            ]
        ),
        (
            3, "3. Prototype\nDevelopment",
            56.5, 41, "#FEF9E7", "#D4AC0D", "#D4AC0D",
            [
                "• Build working PHP 8.2 & MySQL app",
                "• Implement card-check room booking",
                "• Construct real-time calendar matrix"
            ]
        ),
        (
            4, "4. User Evaluation",
            81.5, 41, "#FDF2E9", "#E67E22", "#E67E22",
            [
                "• Hands-on demo with staff & guests",
                "• Test multi-room card booking & GCash",
                "• Gather feedback on UI & workflow"
            ]
        ),
        (
            5, "5. Prototype\nRefinement",
            56.5, 17, "#F5EEF8", "#8E44AD", "#8E44AD",
            [
                "• Card check multi-room selection",
                "• Dropzone multi-file gallery upload",
                "• Room photo magnification modal",
                "• 4-status lifecycle & first-to-pay rule"
            ]
        ),
        (
            6, "6. System Testing",
            28.5, 17, "#EAFAF1", "#27AE60", "#27AE60",
            [
                "• Test overlapping booking validation",
                "• Verify checkout room turnover",
                "• Security audit & responsive UI testing"
            ]
        ),
        (
            7, "7. Deployment &\nMaintenance",
            3.0, 17, "#EAECEE", "#2C3E50", "#2C3E50",
            [
                "• Deploy to Hostinger & local XAMPP",
                "• Orient hotel staff & custodians",
                "• Conduct ISO/IEC 25010 evaluation"
            ]
        ),
    ]

    for pid, title, px, py, bg_col, bdr_col, bdg_col, bullets in phases:
        # Card background
        card = patches.FancyBboxPatch(
            (px, py), cw, ch, boxstyle="round,pad=0.3,rounding_size=0.6",
            facecolor=bg_col, edgecolor=bdr_col, lw=1.5
        )
        ax.add_patch(card)

        # Header badge circle
        badge = patches.Circle((px + 2.6, py + ch - 2.8), 1.5, facecolor=bdg_col, edgecolor="#FFFFFF", lw=1.0)
        ax.add_patch(badge)
        ax.text(px + 2.6, py + ch - 2.8, str(pid), ha='center', va='center',
                fontfamily=font_family, fontsize=10, fontweight='bold', color="#FFFFFF")

        # Card Title
        ax.text(px + 4.8, py + ch - 2.8, title, ha='left', va='center',
                fontfamily=font_family, fontsize=9.2, fontweight='bold', color="#2C3E50", linespacing=1.1)

        # Divider line
        ax.plot([px + 1.2, px + cw - 1.2], [py + ch - 5.2, py + ch - 5.2], color=bdr_col, lw=0.8, alpha=0.5)

        # Bullets
        bullet_text = "\n".join(bullets)
        ax.text(px + 1.2, py + ch - 6.2, bullet_text, ha='left', va='top',
                fontfamily=font_family, fontsize=7.6, color="#34495E", linespacing=1.3)

    # =========================================================================
    # FORWARD CONNECTIONS (Arrows)
    # =========================================================================
    # Phase 1 -> Phase 2 (23.0 to 28.5)
    ax.annotate('', xy=(28.5, 48.25), xytext=(23.0, 48.25),
                arrowprops=dict(arrowstyle="->", color="#2980B9", lw=2.2))

    # Phase 2 -> Phase 3 (48.5 to 56.5)
    ax.annotate('', xy=(56.5, 48.25), xytext=(48.5, 48.25),
                arrowprops=dict(arrowstyle="->", color="#16A085", lw=2.2))

    # Phase 3 -> Phase 4 (76.5 to 81.5)
    ax.annotate('', xy=(81.5, 48.25), xytext=(76.5, 48.25),
                arrowprops=dict(arrowstyle="->", color="#D4AC0D", lw=2.2))

    # Phase 4 down to Phase 5 (Elbow: bottom of Card 4 at (91.5, 41.0) down to y=24.25, then left into Card 5 at (76.5, 24.25))
    ax.annotate('', xy=(76.5, 24.25), xytext=(91.5, 41.0),
                arrowprops=dict(arrowstyle="->", color="#E67E22", lw=2.2,
                                connectionstyle="angle,angleA=-90,angleB=180,rad=4"))
    ax.text(93.0, 31.5, "User Comments\n& Feedback", ha='left', va='center',
            fontfamily=font_family, fontsize=8.2, fontweight='bold', color="#D35400")

    # ITERATION LOOP: Phase 5 back to Phase 3 (Straight upward dashed arrow at x=66.5)
    ax.annotate('', xy=(66.5, 41.0), xytext=(66.5, 31.5),
                arrowprops=dict(arrowstyle="->", color="#C0392B", lw=2.5, linestyle="--"))
    ax.text(68.0, 36.25, "Iterative Loop\n(Revisions based on\nHotel Staff & Guest Input)", ha='left', va='center',
            fontfamily=font_family, fontsize=7.8, fontweight='bold', color="#C0392B")

    # Phase 5 -> Phase 6 (When Approved) (56.5 to 48.5, gap is 8 units!)
    ax.annotate('', xy=(48.5, 24.25), xytext=(56.5, 24.25),
                arrowprops=dict(arrowstyle="->", color="#8E44AD", lw=2.2))
    ax.text(51.8, 27.2, "If Approved\nby Users", ha='center', va='center',
            fontfamily=font_family, fontsize=7.5, fontweight='bold', color="#8E44AD",
            bbox=dict(boxstyle="round,pad=0.2", facecolor="#FFFFFF", edgecolor="none", alpha=0.95))

    # Phase 6 -> Phase 7 (28.5 to 23.0)
    ax.annotate('', xy=(23.0, 24.25), xytext=(28.5, 24.25),
                arrowprops=dict(arrowstyle="->", color="#27AE60", lw=2.2))

    # Iteration Area Highlight Box
    loop_box = patches.FancyBboxPatch(
        (55.0, 14.0), 48.0, 44.5, boxstyle="round,pad=0.3,rounding_size=1.0",
        facecolor="none", edgecolor="#C0392B", lw=1.5, linestyle=":"
    )
    ax.add_patch(loop_box)
    ax.text(101.5, 15.8, "PROTOTYPING & EVALUATION LOOP", ha='right', va='center',
            fontfamily=font_family, fontsize=8.2, fontweight='bold', color="#C0392B")

    plt.tight_layout()
    os.makedirs(os.path.dirname(output_png), exist_ok=True)
    plt.savefig(output_png, dpi=300, bbox_inches='tight')
    if output_svg:
        plt.savefig(output_svg, bbox_inches='tight')
    plt.close()
    print(f"Generated clean modern Prototyping SDLC diagram: {output_png}")

if __name__ == "__main__":
    draw_prototyping_model("Documentation/diagrams/Figure_2_Prototyping_Model.png")
