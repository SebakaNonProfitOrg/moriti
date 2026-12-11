const CONSENT_EVENT = 'moriti:consent';

export function initConsentForm() {
  const cAge = document.getElementById('c-age');
  const cConsent = document.getElementById('c-consent');
  const cOptional = document.getElementById('c-optional');
  const agreeBtn = document.getElementById('agree-btn');

  function syncAgree() {
    agreeBtn.disabled = !(cAge.checked && cConsent.checked);
  }

  [cAge, cConsent].forEach(function (checkbox) {
    checkbox.addEventListener('change', syncAgree);
  });
  syncAgree();

  agreeBtn.addEventListener('click', function () {
    if (agreeBtn.disabled) return;

    const detail = {
      ageConfirmed: cAge.checked,
      datasetConsent: cConsent.checked,
      shareDemographics: cOptional.checked,
      at: new Date().toISOString(),
    };

    // TODO: send `detail` to your API as the consent record, then continue to step 2
    document.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: detail }));
    console.log('Consent recorded', detail);

    agreeBtn.textContent = 'Creating account…';
    agreeBtn.disabled = true;
  });
}
