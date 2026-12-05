import './styles/index.css';
import { render } from 'hono/jsx/dom';
import { App } from './ui/app';

const root = document.getElementById('root');
if (!root) throw new Error('#root is missing in index.html');

// The prerendered markup is swapped for the live tree in one replaceChildren() call.
render(<App />, root);
