import type { Client } from '@/content/botPage';
import s from './bot.module.css';

/** The businesses that work with OKAI, by name: one line each, no logos. */
export default function Clients({ title, clients }: { title: string; clients: Client[] }) {
  return (
    <div className={s.clients}>
      <p className={s.clientsTitle}>{title}</p>
      <ul className={s.clientsList}>
        {clients.map((client) => (
          <li key={client.name}>
            <span className={s.clientName}>{client.name}</span>
            <span className={s.clientTown}>{client.town}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
