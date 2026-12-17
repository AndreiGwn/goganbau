/** "In 2 Schritten zur Angebotsanfrage": step 1 narrows the service list of step 2, then the inquiry form opens with that service. */
export function initQuote() {
    document.querySelectorAll('form[data-quote]').forEach((quote) => {
        const select = quote.elements.leistung;
        const open = select.options[0];
        const options = [...select.querySelectorAll('optgroup option')];

        quote.addEventListener('change', (e) => {
            const keys = e.target.dataset.keys?.split(' ');
            if (!keys) return;
            select.replaceChildren(open, ...options.filter((o) => keys.includes(o.value)));
            select.value = '';
        });

        // On the home page the inquiry form is further down: fill it in and scroll instead of reloading the page.
        const inquiry = document.querySelector('form[data-inquiry-form]');
        if (!inquiry) return;
        quote.addEventListener('submit', (e) => {
            e.preventDefault();
            const option = select.value && inquiry.querySelector(`option[data-key="${CSS.escape(select.value)}"]`);
            inquiry.elements.service.value = option ? option.value : '';
            document.getElementById('anfrage').scrollIntoView();
            inquiry.elements.name.focus({ preventScroll: true });
        });
    });
}
