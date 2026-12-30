'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatPrice } from '@/lib/helpers';
import { MenuItem } from '@/lib/types';

interface CustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, summary: string, extraTotal: number) => void;
}

// Product customization modal (corresponding to temp/js/customize.js)
export default function CustomizeModal({ item, onClose, onConfirm }: CustomizeModalProps) {
  const [selections, setSelections] = useState<Record<number, number[]>>({});

  useEffect(() => {
    if (!item) {
      setSelections({});
      return;
    }
    const defaults: Record<number, number[]> = {};
    (item.customizations || []).forEach((group, gIdx) => {
      if (group.type === 'single' && group.choices.length > 0) {
        defaults[gIdx] = [0];
      } else {
        defaults[gIdx] = [];
      }
    });
    setSelections(defaults);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const { labels, extraTotal } = useMemo(() => {
    if (!item) return { labels: [] as string[], extraTotal: 0 };
    const pickedLabels: string[] = [];
    let extra = 0;

    (item.customizations || []).forEach((group, gIdx) => {
      const indices = selections[gIdx] || [];
      indices.forEach((cIdx) => {
        const choice = group.choices[cIdx];
        if (!choice) return;
        pickedLabels.push(choice.name);
        extra += choice.extra;
      });
    });

    return { labels: pickedLabels, extraTotal: extra };
  }, [item, selections]);

  if (!item) return null;

  const handleToggle = (gIdx: number, cIdx: number, type: 'single' | 'multi') => {
    setSelections((prev) => {
      if (type === 'single') {
        return { ...prev, [gIdx]: [cIdx] };
      }
      const current = prev[gIdx] || [];
      const exists = current.includes(cIdx);
      return {
        ...prev,
        [gIdx]: exists ? current.filter((i) => i !== cIdx) : [...current, cIdx]
      };
    });
  };

  const handleConfirm = () => {
    onConfirm(item, labels.join(' • '), extraTotal);
  };

  return (
    <div
      id="customizeModal"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalItemName">
        <div className="modal-header">
          <div>
            <span id="modalItemCat" className="food-cat">
              {item.category}
            </span>
            <h3 id="modalItemName">{item.name}</h3>
          </div>
          <button
            type="button"
            id="closeModalBtn"
            className="modal-close"
            aria-label="Close"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <p id="modalItemDesc" className="modal-desc">
          {item.description}
        </p>
        <div id="modalOptionsContainer" className="modal-options">
          {(item.customizations || []).map((group, gIdx) => {
            const inputType = group.type === 'multi' ? 'checkbox' : 'radio';
            const selectedIndices = selections[gIdx] || [];
            return (
              <div className="option-group" key={group.label}>
                <h4>{group.label}</h4>
                <div className="option-choices">
                  {group.choices.map((choice, cIdx) => {
                    const isSelected = selectedIndices.includes(cIdx);
                    const extraText =
                      choice.extra > 0 ? ` (+${formatPrice(choice.extra)})` : '';
                    return (
                      <label
                        className={`option-chip${isSelected ? ' selected' : ''}`}
                        key={choice.name}
                      >
                        <input
                          type={inputType}
                          name={`opt-group-${gIdx}`}
                          checked={isSelected}
                          onChange={() => handleToggle(gIdx, cIdx, group.type)}
                        />
                        <span>
                          {choice.name}
                          {extraText}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <div className="modal-footer">
          <div className="modal-price-box">
            <span>Item Total</span>
            <strong id="modalTotalPrice">{formatPrice(item.price + extraTotal)}</strong>
          </div>
          <button
            type="button"
            id="confirmCustomizeBtn"
            className="btn btn-primary"
            onClick={handleConfirm}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
