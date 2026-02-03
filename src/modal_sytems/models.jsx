import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';

// project imports
import MainCard from 'components/MainCard';
import { useModal } from '../modal_sytems/DynamicModal';
import "./../pages/properties/accordion.css";

export default function Models() {
  const { openModal } = useModal();

  const openTextModal = () => {
    openModal({
      type: 'text',
      title: 'Text Modal',
      message:
        "What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five centuries."
    });
  };

  const openTableModal = () => {
    openModal({
      type: 'table',
      title: 'Table Modal',
      data: [
        { name: 'Anand Villa', owner: 'Akash' },
        { name: 'Green Homes', owner: 'Sateesh' }
      ],
      columns: [
        { field: 'name', headerName: 'Property Name' },
        { field: 'owner', headerName: 'Owner' }
      ]
    });
  };

  const openListModal = () => {
    openModal({
      type: 'list',
      title: 'Amenities',
      list: ['Power Backup', 'Parking', 'Lift', 'CCTV']
    });
  };

  const openKeyValueModal = () => {
    openModal({
      type: 'keyValue',
      title: 'Property Details',
      data: {
        'Property Name': 'Anand Villa',
        Owner: 'Akash',
        Tenant: 'Sateesh',
        Rent: '₹25,000'
      }
    });
  };

  const openFormModal = () => {
    openModal({
      type: 'form',
      size: 'sm',
      title: 'Form Modal',
      fields: [
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'password', label: 'Password', type: 'password', required: true }
      ],
      onSubmit: (data) => {
        console.log('Login data:', data);
      }
    });
  };

  // ✅ Single View Details modal
  const openViewDetailsModal = () => {
    openModal({
      type: 'accordion',
      size: 'lg',
      title: 'Complete Property Details',
      sections: [
        {
          title: 'Property Details',
          content: {
            'Property Name': 'Anand Villa',
            Address: 'Hyderabad',
            'Property Type': 'Apartment'
          }
        },
        {
          title: 'Rent Details',
          content: {
            'Rent Type': 'Monthly',
            Amount: '₹25,000',
            'Security Deposit': '₹50,000'
          }
        },
        {
          title: 'Owner Details',
          content: {
            Name: 'Akash',
            Phone: '9999999999',
            Email: 'akash@gmail.com'
          }
        },
        {
          title: 'Tenant Details',
          content: {
            Name: 'Sateesh',
            Phone: '8888888888',
            Email: 'sateesh@gmail.com'
          }
        },
        {
          title: 'Facilities & Plan',
          content: {
            Facilities: 'Parking, Lift, CCTV',
            Plan: 'Premium'
          }
        }
      ]
    });
  };

  return (
    <MainCard title="Dynamic Modals">
      <Grid container spacing={2}>
        <Grid item>
          <Button variant="contained" onClick={openTextModal}>
            Text Modal
          </Button>
        </Grid>

        <Grid item>
          <Button variant="outlined" onClick={openTableModal}>
            Table Modal
          </Button>
        </Grid>

        <Grid item>
          <Button variant="contained" color="success" onClick={openListModal}>
            List Modal
          </Button>
        </Grid>

        <Grid item>
          <Button variant="outlined" color="warning" onClick={openKeyValueModal}>
            Key-Value Modal
          </Button>
        </Grid>

        <Grid item>
          <Button variant="contained" color="secondary" onClick={openFormModal}>
            Form Modal
          </Button>
        </Grid>

        <Grid item>
          <Button variant="outlined" size="small" onClick={openViewDetailsModal}>
            View Details
          </Button>
        </Grid>
      </Grid>
    </MainCard>
  );
}