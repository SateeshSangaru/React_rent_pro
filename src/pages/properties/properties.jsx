import { DataGrid } from '@mui/x-data-grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MainCard from 'components/MainCard';
import { useModal } from '../../modal_sytems/DynamicModal';
import "./accordion.css";
/* ============================== BACKEND DATA ============================== */

const rows = [
  {
    id: 1,
    property_details: {
      property_name: 'Anand Villa',
      address: 'Bangalore',
      property_type: '1 RK',
      rent_details: {
        rent_type: 'Monthly',
        rent_amount: 25000,
        security_deposit: '2 Months'
      }
    },
    owner_details: {
      primary_contact_details: {
        owner_name: 'Akash',
        phone_no: '6543217890',
        email_address: 'akash@gmail.com'
      }
    },
    tenant_details: {
      primary_contact_details: {
        tenant_name: 'Sateesh Sangaru',
        phone_no: '9876543210',
        email_address: 'sateesh@gmail.com'
      }
    },
    facilities: ['Parking', 'Lift', 'CCTV'],
    selected_plan: 'Premium'
  },
  {
    id: 2,
    property_details: {
      property_name: 'Anand Villa 2',
      address: 'Bangalore',
      property_type: '1 RK',
      rent_details: {
        rent_type: 'Monthly',
        rent_amount: 25000,
        security_deposit: '2 Months'
      }
    },
    owner_details: {
      primary_contact_details: {
        owner_name: 'Akash',
        phone_no: '6543217890',
        email_address: 'akash@gmail.com'
      }
    },
    tenant_details: {
      primary_contact_details: {
        tenant_name: 'Jayaram',
        phone_no: '9876543210',
        email_address: 'sateesh@gmail.com'
      }
    },
    facilities: ['Parking', 'Lift', 'CCTV'],
    selected_plan: 'Premium'
  }
];

/* ============================== COLUMNS ============================== */

const columns = [
  { field: 'id', headerName: 'ID', width: 100 },

  {
    field: 'property',
    headerName: 'Property Details',
    width: 260,
    valueGetter: (_, row) => row.property_details?.property_name,
    renderCell: (params) => (
      <Typography
        sx={{ cursor: 'pointer', color: 'primary.main', textDecoration: 'underline' }}
        onClick={() => params.row.onOpen('property')}
      >
        {params.value}
      </Typography>
    )
  },

  {
    field: 'owner',
    headerName: 'Owner Details',
    width: 260,
    valueGetter: (_, row) =>
      row.owner_details?.primary_contact_details?.owner_name,
    renderCell: (params) => (
      <Typography
        sx={{ cursor: 'pointer', color: 'secondary.main', textDecoration: 'underline' }}
        onClick={() => params.row.onOpen('owner')}
      >
        {params.value}
      </Typography>
    )
  },

  {
    field: 'tenant',
    headerName: 'Tenant Details',
    width: 260,
    valueGetter: (_, row) =>
      row.tenant_details?.primary_contact_details?.tenant_name ?? '—',
    renderCell: (params) => (
      <Typography
        sx={{ cursor: 'pointer', color: 'success.main', textDecoration: 'underline' }}
        onClick={() => params.row.onOpen('tenant')}
      >
        {params.value}
      </Typography>
    )
  },

  {
    field: 'viewAll',
    headerName: 'View All Details',
    width: 180,
    sortable: false,
    renderCell: (params) => (
      <Button
        size="small"
        variant="outlined"
        onClick={() => params.row.onOpen('all')}
      >
        View
      </Button>
    )
  }
];

/* ============================== COMPONENT ============================== */

export default function Properties() {
  const { openModal } = useModal();

  const rowsWithHandlers = rows.map((row) => ({
    ...row,

    onOpen: (type) => {
      let sections = [];
      let modal_type = 'keyValue';
      if (type === 'property') {
        modal_type = 'accordion';
        sections = [
          {
            title: 'Property Details',
            content: {
              'Property Name': row.property_details.property_name,
              'Address': row.property_details.address,
              'Type': row.property_details.property_type
            }
          },
          {
            title: 'Rent Details',
            content: {
              'Rent Type': row.property_details.rent_details.rent_type,
              'Amount': `₹${row.property_details.rent_details.rent_amount}`,
              'Security Deposit': row.property_details.rent_details.security_deposit
            }
          }
        ];
      } else if (type === 'owner') {
        sections = [
          {
            title: 'Owner Details',
            content: {
              'Name': row.owner_details.primary_contact_details.owner_name,
              'Phone': row.owner_details.primary_contact_details.phone_no,
              'Email': row.owner_details.primary_contact_details.email_address
            }
          }
        ];
      } else if (type === 'tenant') {
        sections = [
          {
            title: 'Tenant Details',
            content: {
              'Name': row.tenant_details.primary_contact_details.tenant_name,
              'Phone': row.tenant_details.primary_contact_details.phone_no,
              'Email': row.tenant_details.primary_contact_details.email_address
            }
          }
        ];
      } else if (type === 'all') {
        modal_type = 'accordion';
        sections = [
          {
            title: 'Property Details',
            content: {
              'Property Name': row.property_details.property_name,
              'Address': row.property_details.address,
              'Property Type': row.property_details.property_type
            }
          },
          {
            title: 'Rent Details',
            content: {
              'Rent Type': row.property_details.rent_details.rent_type,
              'Amount': `₹${row.property_details.rent_details.rent_amount}`,
              'Security Deposit': row.property_details.rent_details.security_deposit
            }
          },
          {
            title: 'Owner Details',
            content: {
              'Name': row.owner_details.primary_contact_details.owner_name,
              'Phone': row.owner_details.primary_contact_details.phone_no,
              'Email': row.owner_details.primary_contact_details.email_address
            }
          },
          {
            title: 'Tenant Details',
            content: {
              'Name': row.tenant_details.primary_contact_details.tenant_name,
              'Phone': row.tenant_details.primary_contact_details.phone_no,
              'Email': row.tenant_details.primary_contact_details.email_address
            }
          },
          {
            title: 'Facilities & Plan',
            content: {
              'Facilities': row.facilities.join(', '),
              'Plan': row.selected_plan
            }
          }
        ];
      }

      openModal({
        type: 'accordion',
        size: type === 'all' ? 'lg' : 'md',
        title:
          type === 'all'
            ? 'Complete Property Details'
            : `${type.charAt(0).toUpperCase() + type.slice(1)} Details`,
        sections
      });
    }
  }));

  return (
    <MainCard title="Properties">
      <DataGrid
        rows={rowsWithHandlers}
        columns={columns}
        pageSizeOptions={[5, 10]}
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 5 } }
        }}
        sx={{ border: 0 }}
      />
    </MainCard>
  );
}