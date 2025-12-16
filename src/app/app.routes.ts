import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Torrent } from './pages/torrent/torrent';

export const routes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: ":id",
        component: Torrent
    }
];
