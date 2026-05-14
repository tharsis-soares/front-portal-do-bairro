import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[bsReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  @Input() revealDuration = 600; // milliseconds
  @Input() revealThreshold = 0.1;
  @Input() revealMargin = '0px 0px -10% 0px';
  @Input() revealAnimation: 'fadeInUp' | 'fadeIn' | 'slideInUp' | 'zoomIn' = 'fadeInUp';

  private intersectionObserver: IntersectionObserver | null = null;
  private hasBeenRevealed = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    // Add initial state
    this.renderer.addClass(this.el.nativeElement, 'bs-reveal');
    this.renderer.addClass(this.el.nativeElement, 'hidden');

    this.setupIntersectionObserver();
    this.injectAnimationStyles();
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }

  private setupIntersectionObserver(): void {
    const options = {
      threshold: this.revealThreshold,
      rootMargin: this.revealMargin,
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !this.hasBeenRevealed) {
          this.reveal();
          this.hasBeenRevealed = true;
        }
      });
    }, options);

    this.intersectionObserver.observe(this.el.nativeElement);
  }

  private reveal(): void {
    setTimeout(() => {
      this.renderer.removeClass(this.el.nativeElement, 'hidden');
      this.renderer.addClass(this.el.nativeElement, 'visible');
      this.renderer.setStyle(
        this.el.nativeElement,
        'animation',
        `${this.revealAnimation} ${this.revealDuration}ms ease-out forwards`
      );
    }, this.revealDelay);
  }

  private injectAnimationStyles(): void {
    if (!document.getElementById('bs-reveal-animations')) {
      const style = this.renderer.createElement('style');
      this.renderer.setAttribute(style, 'id', 'bs-reveal-animations');
      this.renderer.setProperty(
        style,
        'textContent',
        `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .bs-reveal.hidden {
          opacity: 0;
        }

        .bs-reveal.visible {
          opacity: 1;
        }
      `
      );
      this.renderer.appendChild(document.head, style);
    }
  }
}
