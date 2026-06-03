import CommonTable from '../../common/CommonTable';
import type { CustomColumnDef } from '../../common/ColumnTypes';
import type { CellContext } from '@tanstack/react-table';
import useDateFormat from '@/hooks/useDateFormat';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  organization: number;
  created_by: number;
  created_at: string;
  updated_at: string;
}

const Customers = () => {
  const dateFormat = useDateFormat();
  const customerData: Customer[] = [
    {
      id: 1,
      name: 'Customer 1',
      email: 'customer1@gmail.com',
      phone: '123456789',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:40:39.480300Z',
      updated_at: '2025-11-13T06:40:39.480320Z',
    },

    {
      id: 2,
      name: 'Customer 2',
      email: 'customer2@gmail.com',
      phone: '123456799',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:26.571691Z',
      updated_at: '2025-11-13T06:41:26.571711Z',
    },

    {
      id: 3,
      name: 'Customer 3',
      email: 'customer3@gmail.com',
      phone: '123456777',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:40.464257Z',
      updated_at: '2025-11-13T06:41:40.464274Z',
    },

    {
      id: 4,
      name: 'Customer 4',
      email: 'customer4@gmail.com',
      phone: '1233333333',
      company_name: 'B-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:58.225234Z',
      updated_at: '2025-11-13T06:50:09.728528Z',
    },
    {
      id: 5,
      name: 'Customer 2',
      email: 'customer2@gmail.com',
      phone: '123456799',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:26.571691Z',
      updated_at: '2025-11-13T06:41:26.571711Z',
    },

    {
      id: 6,
      name: 'Customer 3',
      email: 'customer3@gmail.com',
      phone: '123456777',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:40.464257Z',
      updated_at: '2025-11-13T06:41:40.464274Z',
    },

    {
      id: 7,
      name: 'Customer 4',
      email: 'customer4@gmail.com',
      phone: '1233333333',
      company_name: 'B-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:58.225234Z',
      updated_at: '2025-11-13T06:50:09.728528Z',
    },
    {
      id: 8,
      name: 'Customer 2',
      email: 'customer2@gmail.com',
      phone: '123456799',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:26.571691Z',
      updated_at: '2025-11-13T06:41:26.571711Z',
    },

    {
      id: 9,
      name: 'Customer 3',
      email: 'customer3@gmail.com',
      phone: '123456777',
      company_name: 'A-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:40.464257Z',
      updated_at: '2025-11-13T06:41:40.464274Z',
    },

    {
      id: 10,
      name: 'Customer 4',
      email: 'customer4@gmail.com',
      phone: '1233333333',
      company_name: 'B-Ltd',
      organization: 3,
      created_by: 4,
      created_at: '2025-11-13T06:41:58.225234Z',
      updated_at: '2025-11-13T06:50:09.728528Z',
    },
  ];

  const CustomerTableCell = ({
    column,
    row,
    getValue,
  }: CellContext<Customer, any>) => {
    const value = getValue();

    switch (column.id) {
      case 'name':
        return (
          <div>
            {value}
          </div>
        );

      case 'email':
        return value || '-';

      case 'phone':
        return value || '-';

      case 'company_name':
        return value || '-';

      case 'organization':
        return value || '-';

      case 'created_by':
        return dateFormat().dateFormatter(value,'DD-MM-YYYY')|| '-';

      case 'created_at':
        return <div>{dateFormat().dateFormatter(value,'DD-MM-YYYY') || '-'}</div>;

      case 'updated_at':
        return <div>{dateFormat().dateFormatter(value,'MM-YYYY') || '-'}</div>;

      case 'action':
        return (
          <button
            className="btn btn-sm btn-info"
            onClick={() =>
              console.log(row.original)
            }
          >
            View
          </button>
        );

      default:
        return '-';
    }
  };

  const customerColumns: CustomColumnDef<Customer>[] = [
    {
      accessorKey: 'name',
      header: 'Customer Name',
      cell: CustomerTableCell,
      contentClassName: 'text-nowrap',
    },

    {
      accessorKey: 'email',
      header: 'Email',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'phone',
      header: 'Phone',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'company_name',
      header: 'Company',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'organization',
      header: 'Organization',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'created_by',
      header: 'Created By',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'created_at',
      header: 'Created At',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'updated_at',
      header: 'Updated At',
      cell: CustomerTableCell,
    },

    {
      accessorKey: 'action',
      header: 'Action',
      cell: CustomerTableCell,
    },
  ];

  return (
    <div className="cust-card">
      <h3 className="mb-4">Customers</h3>

      <div className="customer-table-wrapper">
        <CommonTable<Customer>
          data={customerData}
          columns={customerColumns}
        />
      </div>
    </div>
  );
};

export default Customers;