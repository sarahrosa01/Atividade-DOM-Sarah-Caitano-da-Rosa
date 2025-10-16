//Seletores do DOM
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Função que cria um <li> com texto e botão "Remover"
function createTaskItem(text) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Remover';
    deleteBtn.className = 'delete-btn';
    deleteBtn.type = 'button';

    // Evento de remover
    deleteBtn.addEventListener('click', function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

// Captura o submit do formulário
taskForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Delegação de eventos na <ul>
    taskList.addEventListener('click', function (e) {
        const li = e.target.closest('li');
        if (!li) return;

        // remover tarefa
        if (e.target.classList.contains('delete-btn')) {
            li.remove();
            return;
        }

        // marcar como concluída
        if (e.target.tagName === 'SPAN') {
            li.classList.toggle('completed');
        }
    });
    const text = taskInput.value.trim();
    if (!text) return;

    const li = createTaskItem(text);
    taskList.appendChild(li);

    taskInput.value = '';
    taskInput.focus();
});
let currentFilter = 'all';

// Editar texto ao clicar duas vezes
taskList.addEventListener('dblclick', function (e) {
    if (e.target.tagName === 'SPAN') {
        const span = e.target;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = span.textContent;

        span.replaceWith(input);
        input.focus();

        input.addEventListener('blur', function () {
            span.textContent = input.value.trim();
            input.replaceWith(span);

        });


    }
});

// Filtros
document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', function () {
        currentFilter = btn.dataset.filter;
        applyFilter();
    });
});

function applyFilter() {
    taskList.querySelectorAll('li').forEach(li => {
        li.style.display = 'block';
        if (currentFilter === 'active') {
            if (li.classList.contains('completed')) {
                li.style.display = 'none';
            }
        } else if (currentFilter === 'completed') {
            if (!li.classList.contains('completed')) {
                li.style.display = 'none';
            }
        }
    });
}