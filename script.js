function onLoad() {
    if (document.querySelector('.book-list')) {
        const checkboxes = document.querySelectorAll('.show-more-toggle');
        const labels = document.querySelectorAll('.book-slot-show-more');

        for (let i = 0; i < checkboxes.length; i++) {
            const name = 'show-more-' + (i + 1);
            checkboxes[i].id = name;
            labels[i].htmlFor = name;
        }

        document.querySelectorAll('.book-slot-info-paragraph').forEach((paragraph, index) => {
            if (paragraph.scrollHeight <= paragraph.clientHeight) {
                labels[index].style.display = 'none';
            }
        });
    }
}

// window.addEventListener('load', onLoad);
onLoad();