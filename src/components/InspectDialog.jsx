import { Fragment, useEffect, useRef } from 'react';

export default function InspectDialog({ item, openerRef, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  function handleNativeClose() {
    onClose();
    if (openerRef.current && typeof openerRef.current.focus === 'function') {
      openerRef.current.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="arch-dialog"
      id="inspectDialog"
      aria-labelledby="dialogTitle"
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current.close();
        }
      }}
      onClose={handleNativeClose}
    >
      {item && (
        <div className="dialog-shell">
          <div className="dialog-head">
            <div>
              <div className="dialog-kicker">{item.kicker}</div>
              <h3 className="dialog-title" id="dialogTitle">
                {item.title}
              </h3>
            </div>
            <button
              ref={closeBtnRef}
              className="dialog-close"
              type="button"
              aria-label="Close architecture inspector"
              onClick={() => dialogRef.current?.close()}
            >
              &times;
            </button>
          </div>

          <div className="dialog-body">
            <div className="arch-diagram-box">
              <div className="arch-diagram-title">SYSTEM PIPELINE FLOW</div>
              <div className="flow-nodes">
                {item.flow.map((node, idx) => (
                  <Fragment key={node}>
                    <span className={`flow-node${idx === item.flow.length - 1 ? ' is-highlight' : ''}`}>
                      {node}
                    </span>
                    {idx < item.flow.length - 1 && (
                      <span className="flow-arrow" aria-hidden="true">
                        -&gt;
                      </span>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            <div className="dialog-section">
              <h4>Core Engineering Details</h4>
              <p>{item.summary}</p>
            </div>

            <div className="dialog-section">
              <h4>Key Verified Outcomes</h4>
              <ul className="bullet-list">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dialog-foot">
            <span className="tech-row">
              {item.stack.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </span>
            <a className="btn-primary" href={item.url} target="_blank" rel="noopener noreferrer">
              {item.linkLabel}
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
