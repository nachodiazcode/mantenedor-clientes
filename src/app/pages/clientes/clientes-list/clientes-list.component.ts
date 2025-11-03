import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ClienteService } from 'src/app/shared/services/cliente.service';
import { Cliente } from 'src/app/shared/models/cliente.model';
import { ModalClienteComponent } from '../modal-cliente/modal-cliente.component';

@Component({
  selector: 'app-clientes-list',
  templateUrl: './clientes-list.component.html',
  styleUrls: ['./clientes-list.component.scss']
})
export class ClientesListComponent implements OnInit {
  displayedColumns: string[] = ['rut', 'nombre', 'tipoCliente', 'estado', 'acciones'];
  dataSource = new MatTableDataSource<Cliente>([]);
  filtroTexto = '';
  filtroEstado = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private clienteService: ClienteService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.getClientes().subscribe((clientes: Cliente[]) => {
      this.dataSource.data = clientes;
      this.dataSource.paginator = this.paginator;
    });
  }

  aplicarFiltros(): void {
    this.dataSource.filterPredicate = (data: Cliente, filter: string) => {
      const texto = this.filtroTexto.toLowerCase();
      const estado = this.filtroEstado;
      const coincideTexto =
        data.rut.toLowerCase().includes(texto) || data.nombre.toLowerCase().includes(texto);
      const coincideEstado = estado ? data.estado === estado : true;
      return coincideTexto && coincideEstado;
    };
    this.dataSource.filter = `${this.filtroTexto}${this.filtroEstado}`;
  }

  abrirModal(cliente?: Cliente): void {
    const dialogRef = this.dialog.open(ModalClienteComponent, {
      width: '400px',
      data: cliente ? { ...cliente } : null
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.cargarClientes();
    });
  }

  eliminarCliente(cliente: Cliente): void {
    if (cliente.estado !== 'Inactivo') {
      alert('Solo se pueden eliminar clientes inactivos.');
      return;
    }
    if (confirm(`¿Eliminar cliente ${cliente.nombre}?`)) {
      this.clienteService.deleteCliente(cliente._id!).subscribe(() => this.cargarClientes());
    }
  }
}
