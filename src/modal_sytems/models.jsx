import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

// project imports
import MainCard from 'components/MainCard';
import {useModal} from '../modal_sytems/DynamicModal';
export default function Models() {
  const { openModal } = useModal();
  const openTextModal = () => {
    openModal({
      type: 'text',
      title: 'Text Modal',
      message: 'What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.'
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
      list: [
        'Power Backup',
        'Parking',
        'Lift',
        'CCTV'
      ]
    });
  };

  const openKeyValueModal = () => {
    openModal({
      type: 'keyValue',
      title: 'Property Details',
      data: {
        'Property Name': 'Anand Villa',
        'Owner': 'Akash',
        'Tenant': 'Sateesh',
        'Rent': '₹25,000'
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
            // Handle login
            console.log('Login data:', data);
        }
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
      </Grid>
    </MainCard>
  );
}