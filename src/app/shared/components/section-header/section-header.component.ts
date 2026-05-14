import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-header.component.html',
  styleUrls: ['./section-header.component.scss'],
})
export class SectionHeaderComponent {
  @Input({ required: true }) eyebrow!: string;

  @Input({ required: true })
  set title(value: string) {
    this.safeTitle = this.sanitizer.bypassSecurityTrustHtml(value);
  }

  safeTitle!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {}
}