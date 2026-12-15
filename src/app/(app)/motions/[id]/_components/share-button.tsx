'use client';

import { useState } from 'react';
import { Check, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Chair: share a link to the motion. On a phone this opens the share sheet
 * (Messages and so on); elsewhere it copies the link. Pasted into a text, the
 * link shows up as a card with the motion's title.
 */
export function ShareButton({ motionId, title }: { motionId: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}/share/${motionId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return; // they closed the sheet
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy this link to share the motion:', url);
    }
  }

  return (
    <Button variant="outline" size="sm" className="self-start" onClick={share}>
      {copied ? <Check aria-hidden="true" /> : <Share aria-hidden="true" />}
      {copied ? 'Link copied' : 'Share'}
    </Button>
  );
}
