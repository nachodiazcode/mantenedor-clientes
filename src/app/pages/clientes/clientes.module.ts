import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';

import { ClientesRoutingModule } from './clientes-routing.module';  // ✅ <--- importante
import { ClientesListComponent } from './clientes-list/clientes-list.component';
import { ModalClienteComponent } from './modal-cliente/modal-cliente.component';

@NgModule({
  declarations: [
    ClientesListComponent,
    ModalClienteComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSelectModule,
    MatInputModule,
    ClientesRoutingModule
  ]
})
export class ClientesModule { }
