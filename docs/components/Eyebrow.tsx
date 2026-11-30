import type { ReactNode } from "react";

/**
 * Small uppercase section label rendered above a page's H1.
 * Styling lives in styles.css (.altana-eyebrow).
 *
 * `section` names the part of the subject a page covers, as on the SDK's
 * payments pages: <Eyebrow section="Payments">SDK</Eyebrow> reads
 * "SDK | PAYMENTS". The divider is a drawn rule (.eyebrow-part), never a
 * separator character, so it is not read aloud or copied as text.
 */
export function Eyebrow({ children, section }: { children: ReactNode; section?: ReactNode }) {
  return (
    <p className="altana-eyebrow">
      {children}
      {section != null && (
        <>
          {" "}
          <span className="eyebrow-part">{section}</span>
        </>
      )}
    </p>
  );
}
