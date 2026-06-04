import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appCardHover]',
  standalone: true,
})
export class CardHoverDirective {
  // Set up smooth transitions for all changes
  @HostBinding('style.transition') transition = 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)';
  @HostBinding('style.transform') transform = 'translateY(0) scale(1)';
  @HostBinding('style.box-shadow') boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
  @HostBinding('style.border') border = '1px solid rgba(255, 255, 255, 0.08)';

  // HostListeners for hover state
  @HostListener('mouseenter') onMouseEnter() {
    this.applyActiveState();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.applyDefaultState();
  }

  // HostListeners for mobile touch events
  @HostListener('touchstart') onTouchStart() {
    this.applyActiveState();
  }

  @HostListener('touchend') onTouchEnd() {
    this.applyDefaultState();
  }

  private applyActiveState() {
    this.transform = 'translateY(-6px) scale(1.025)';
    // Gold neon glow matching the IMDb yellow color theme
    this.boxShadow = '0 12px 24px rgba(245, 197, 24, 0.25)';
    this.border = '1px solid rgba(245, 197, 24, 0.4)';
  }

  private applyDefaultState() {
    this.transform = 'translateY(0) scale(1)';
    this.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
    this.border = '1px solid rgba(255, 255, 255, 0.08)';
  }
}
