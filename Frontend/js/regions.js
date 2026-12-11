// Region selection (single choice) keeps the recorder card in sync
export function initRegionSelection() {
  const provinces = document.querySelectorAll('.province');
  const regionChip = document.getElementById('region-chip');

  provinces.forEach(function (btn) {
    btn.addEventListener('click', function () {
      provinces.forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      btn.setAttribute('aria-pressed', 'true');
      regionChip.textContent = btn.textContent;
    });
  });
}
