import { useState } from 'react';
import { Table, type Column } from './Table';
import { Button } from '../button/Button';
import { Modal } from '../modal/Modal';
import { ConfirmModal } from '../modal/ConfirmModal';
import './TableCrud.css';

interface TableCrudProps<T> {
  title: string;
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => number;
  onDelete: (id: number) => Promise<void>;
  isLoading?: boolean;
  emptyMessage?: string;
  renderForm: (props: { onSuccess: () => void; onClose: () => void }) => React.ReactNode;
  addButtonText?: string;
  modalTitle?: string;
  deleteColumnHeader?: string;
  confirmDeleteTitle?: string;
  confirmDeleteMessage?: string;
}

export function TableCrud<T>({
  title,
  columns,
  data,
  keyExtractor,
  onDelete,
  isLoading = false,
  emptyMessage = 'No hay datos disponibles',
  renderForm,
  addButtonText = 'Agregar',
  modalTitle = 'Agregar nuevo',
  deleteColumnHeader = 'Acciones',
  confirmDeleteTitle = 'Confirmar eliminación',
  confirmDeleteMessage = '¿Estás seguro de que deseas eliminar este elemento?',
}: TableCrudProps<T>) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSuccess = async () => {
    handleCloseModal();
  };

  const handleDeleteClick = (id: number) => {
    setItemToDelete(id);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (itemToDelete === null) return;

    setIsDeleting(true);
    try {
      await onDelete(itemToDelete);
      setIsConfirmModalOpen(false);
      setItemToDelete(null);
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setIsConfirmModalOpen(false);
    setItemToDelete(null);
  };

  const columnsWithActions: Column<T>[] = [
    ...columns,
    {
      header: deleteColumnHeader,
      accessor: (row) => (
        <Button
          variant="outline-danger"
          onClick={() => handleDeleteClick(keyExtractor(row))}
          title="Eliminar"
        >
          Eliminar
        </Button>
      ),
      width: '120px',
      align: 'center',
    },
  ];

  return (
    <div className="table-crud-container">
      <div className="table-crud-header">
        <h2>{title}</h2>
        <Button onClick={handleOpenModal}>
          {addButtonText}
        </Button>
      </div>

      {isLoading ? (
        <div className="table-crud-loading">Cargando...</div>
      ) : (
        <Table
          columns={columnsWithActions}
          data={data}
          keyExtractor={keyExtractor}
          emptyMessage={emptyMessage}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalTitle}
      >
        {renderForm({ onSuccess: handleSuccess, onClose: handleCloseModal })}
      </Modal>

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title={confirmDeleteTitle}
        message={confirmDeleteMessage}
        confirmText="Eliminar"
        cancelText="Cancelar"
        isLoading={isDeleting}
      />
    </div>
  );
}
