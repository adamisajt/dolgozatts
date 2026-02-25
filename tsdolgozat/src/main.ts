import { Bejegyzes } from './Bejegyzes';

const STORAGE_KEY = 'szines-blog-bejegyzesek';
function mentesLocalStorage(lista: Bejegyzes[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function betoltesLocalStorage(): Bejegyzes[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { title: string; content: string[]; color: string }[];
    return parsed.map(b => new Bejegyzes(b.title, b.content, b.color));
}

let bejegyzesek: Bejegyzes[] = betoltesLocalStorage();

if (bejegyzesek.length === 0) {
    bejegyzesek = [
        new Bejegyzes('elso bejegyzes', ['ez az elso teszt bejegyzes.', 'masodik bekezdes.'], '#e63946'),
        new Bejegyzes('masodik bejegyzes', ['ez a masodik teszt bejegyzes.', 'masodik bekezdes itt is.'], '#2a9d8f'),
    ];
    mentesLocalStorage(bejegyzesek);
}

function megjelenit(): void {
    const main = document.querySelector('main') as HTMLElement;
    main.innerHTML = '';
    bejegyzesek.forEach(b => {
        const article = document.createElement('article');
        const h2 = document.createElement('h2');
        h2.textContent = b.title;
        h2.style.color = b.color;
        article.appendChild(h2);
        b.content.forEach(bekezdes => {
            const p = document.createElement('p');
            p.textContent = bekezdes;
            p.style.color = b.color;
            article.appendChild(p);
        });
        main.appendChild(article);
    });
}

const form = document.querySelector('form') as HTMLFormElement;
form.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    const titleInput = document.getElementById('title') as HTMLInputElement;
    const contentInput = document.getElementById('content') as HTMLTextAreaElement;
    const colorInput = document.getElementById('color') as HTMLInputElement;

    const title = titleInput.value.trim();
    const rawContent = contentInput.value;
    const color = colorInput.value.trim();

    const contentLines = rawContent.split('\n\n').map(s => s.trim()).filter(s => s.length > 0);

    try {
        const uj = new Bejegyzes(title, contentLines, color);
        bejegyzesek.push(uj);
        mentesLocalStorage(bejegyzesek);
        megjelenit();
        form.reset();
    } catch (err) {
        alert((err as Error).message);
    }
});
  
megjelenit();