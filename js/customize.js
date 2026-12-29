// Product customization modal logic
let currentCustomItem = null;

function openCustomizeModal(item) {
  currentCustomItem = item;
  const modal = document.getElementById('customizeModal');
  const nameEl = document.getElementById('modalItemName');
  const catEl = document.getElementById('modalItemCat');
  const descEl = document.getElementById('modalItemDesc');
  const container = document.getElementById('modalOptionsContainer');

  if (!modal || !container) return;

  nameEl.textContent = item.name;
  catEl.textContent = item.category;
  descEl.textContent = item.description;

  const groups = item.customizations || [];
  container.innerHTML = groups.map((group, gIdx) => {
    const inputType = group.type === 'multi' ? 'checkbox' : 'radio';
    return `
      <div class="option-group">
        <h4>${group.label}</h4>
        <div class="option-choices">
          ${group.choices.map((choice, cIdx) => {
            const checked = group.type === 'single' && cIdx === 0 ? 'checked' : '';
            const selectedClass = checked ? 'selected' : '';
            const extraText = choice.extra > 0 ? ` (+${formatPrice(choice.extra)})` : '';
            return `
              <label class="option-chip ${selectedClass}">
                <input
                  type="${inputType}"
                  name="opt-group-${gIdx}"
                  data-name="${choice.name}"
                  data-extra="${choice.extra}"
                  ${checked}
                />
                <span>${choice.name}${extraText}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  updateModalPrice();
  modal.style.display = 'flex';
}

function closeCustomizeModal() {
  const modal = document.getElementById('customizeModal');
  if (modal) modal.style.display = 'none';
  currentCustomItem = null;
}

function getSelectedCustomizations() {
  const container = document.getElementById('modalOptionsContainer');
  if (!container) return { labels: [], extraTotal: 0 };

  const labels = [];
  let extraTotal = 0;

  container.querySelectorAll('input').forEach(input => {
    const chip = input.closest('.option-chip');
    if (chip) chip.classList.toggle('selected', input.checked);
    if (input.checked) {
      labels.push(input.dataset.name);
      extraTotal += Number(input.dataset.extra || 0);
    }
  });

  return { labels, extraTotal };
}

function updateModalPrice() {
  if (!currentCustomItem) return;
  const totalEl = document.getElementById('modalTotalPrice');
  const { extraTotal } = getSelectedCustomizations();
  if (totalEl) {
    totalEl.textContent = formatPrice(currentCustomItem.price + extraTotal);
  }
}

function initCustomizeModal() {
  const modal = document.getElementById('customizeModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const confirmBtn = document.getElementById('confirmCustomizeBtn');
  const container = document.getElementById('modalOptionsContainer');

  if (container) {
    container.addEventListener('change', updateModalPrice);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeCustomizeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCustomizeModal();
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      if (!currentCustomItem) return;
      const { labels, extraTotal } = getSelectedCustomizations();
      const summary = labels.join(' • ');
      const customizedItem = {
        ...currentCustomItem,
        cartKey: `${currentCustomItem.id}::${summary}`,
        price: currentCustomItem.price + extraTotal,
        customSummary: summary
      };
      addToCart(customizedItem);
      closeCustomizeModal();
    });
  }
}
