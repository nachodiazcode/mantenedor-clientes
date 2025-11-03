import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Cliente } from 'src/app/shared/models/cliente.model';
import { ClienteService } from 'src/app/shared/services/cliente.service';

@Component({
  selector: 'app-modal-cliente',
  templateUrl: './modal-cliente.component.html',
  styleUrls: ['./modal-cliente.component.scss']
})
export class ModalClienteComponent {
  cliente: Cliente = {
    rut: '',
    nombre: '',
    tipoCliente: 'Persona',
    estado: 'Activo'
  };

  constructor(
    private dialogRef: MatDialogRef<ModalClienteComponent>,
    private clienteService: ClienteService,
    @Inject(MAT_DIALOG_DATA) public data: Cliente | null
  ) {
    if (data) {
      this.cliente = { ...data }; // Si viene data, la carga para edición
    }
  }

  guardarCliente(): void {
    const peticion = this.data
      ? this.clienteService.updateCliente(this.cliente._id!, this.cliente)
      : this.clienteService.addCliente(this.cliente);

    peticion.subscribe({
      next: () => {
        this.dialogRef.close(true); // ✅ Cierra y recarga lista
      },
      error: (err) => {
        console.error('❌ Error al guardar cliente:', err);
      }
    });
  }

  cancelar(): void {
    this.dialogRef.close(false);
  }
}
