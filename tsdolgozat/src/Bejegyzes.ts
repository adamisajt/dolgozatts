export class Bejegyzes {
    title: string;
    content: string[];
    color: string;
 
    constructor(title: string, content: string[], color: string) {
        if (!title) throw new Error('a title nem lehet ures!');
        if (!content || content.length === 0 || content.every(c => !c)) throw new Error('a content nem lehet ures!');
        if (color.length !== 7 || !color.startsWith('#')) throw new Error('a color het hosszusagu es #el kezdodjon!');
        this.title = title;
        this.content = content;
        this.color = color;
    }
}