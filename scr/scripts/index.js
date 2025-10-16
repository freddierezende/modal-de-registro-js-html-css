function handleModalOpening() {
    const cadastroModal = document.getElementById('cadastroModal');
    const openModalLink = document.getElementById('openModalLink');

    const closeModalButton = document.querySelector('.closeModal');

    openModalLink.addEventListener("click", (e) => {
        e.preventDefault();
        cadastroModal.showModal();
    });

    closeModalButton.addEventListener("click", () => {
        cadastroModal.close();
    });
}

handleModalOpening();