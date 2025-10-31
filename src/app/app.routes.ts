import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: 'auth',
    children: [
        {
            path: "sign-in",
            loadComponent:() => import('./auth/features/sign-in/sign-in').then( (c)=> c.SignIn),
        },
        {
            path: "sign-up",
            loadComponent:() => import('./auth/features/sign-up/sign-up').then( (c)=> c.SignUp),
        },
    ],
},
{
    path: 'utl',
    children:[
        {
            path: 'listaalumnos',
            loadComponent: () =>
                import('./utl/alumnos/alumnos').then((c) => c.Alumnos),
        },
        {
            path: 'agregar',
            loadComponent: () =>
                import('./utl/agregar/agregar').then((c) => c.Agregar),
        },
        {
            path: 'eliminar/:matricula',
            loadComponent: () =>
                import('./utl/eliminar/eliminar').then((c) => c.Eliminar),
        },
        {
            path: 'editar/:matricula',
            loadComponent: () =>
                import('./utl/editar/editar').then((c) => c.Editar),
        },
    ],
},
{
    path: 'distancia',
    children:[
        {
            path: 'calculardistancia',
            loadComponent: () =>
                import('./formularios/distancia/distancia').then((c) => c.Distancia),
        },
    ],
},
{
    path: 'aporb',
    children:[
        {
            path: 'multiplicacion',
            loadComponent: () =>
                import('./formularios/aporb/aporb').then((c) => c.Aporb),
        },
    ],
},
{
    path: 'multiplicacion',
    children:[
        {
            path: 'multiplicaciones',
            loadComponent: () =>
                import('./formularios/multiplicacion/multiplicacion').then((c) => c.Multiplicacion),
        },
    ],
},
{
    path: 'zodiaco',
    children:[
        {
            path: 'calcular',
            loadComponent: () =>
                import('./formularios/zodiaco/zodiaco').then((c) => c.Zodiacocal),
        },
    ],
},
    {path:'', redirectTo: 'admin', pathMatch: 'full'},
    {path:'**', redirectTo:'admin'},

];