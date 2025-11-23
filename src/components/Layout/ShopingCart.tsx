import { useEffect, useRef, useState } from 'react';
import { Badge, Box, ClickAwayListener, Paper, Popper, Tooltip, Typography } from '@mui/material';
import { backendApi, socket } from '../../modules/Axios/AxiosService';
import Container from 'typedi';
import { Link, useNavigate } from 'react-router-dom';
import { AlertService } from '../Alert';
import AuthService from '../../modules/Auth/AuthServices';
import { FaBell, FaShoppingCart } from 'react-icons/fa';
import { CartStore } from '../../modules/Product/Cart';

export const ShoppingCartIcon = () => {
  const auth=Container.get(AuthService);
  const alert=Container.get(AlertService);
  const cart=Container.get(CartStore);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Subscribe Notification
    const userId=auth.data?.user.id
    if(userId){
      cart.load();
    }
    
  }, []);

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  const navigate = useNavigate();
  const onClick = (url: string) => {
    navigate(url)
  };

  return (
    <>
      <ClickAwayListener onClickAway={handleClose}>
        <Box ref={anchorRef} sx={{ cursor: 'pointer' }} onClick={handleToggle}>
          <Tooltip title="Click to view shopping cart" arrow>
            <Badge badgeContent={cart.total} color="error" showZero={false}>
              <FaShoppingCart size={18} />
            </Badge>
          </Tooltip>
          {/* <i className="pi pi-plus-circle" onClick={testNewTotification} style={{ fontSize: '1.5rem', color: 'white' }}></i> */}
        </Box>
      </ClickAwayListener>

      <Popper open={open} anchorEl={anchorRef.current} placement="bottom-start" sx={{position:'relative'}}>
        <Paper elevation={3} sx={{ p: 2, minWidth: 300, marginTop: '1.5rem', maxWidth:'240px'}}>
          <strong>Shopping Cart</strong>
          <ul style={{ margin: 0, padding: '0.5rem', display:'flex', gap:'8px', flexDirection:'column' }}>
            {cart.cart.map((item, index) => (
              <ul key={index} onClick={() => onClick("/product-detail?id="+item.product.id)}
              style={{listStyleType:'none', borderBottom:'1px solid #ccc', paddingBottom:'4px', cursor:'pointer',
                display:'flex', justifyContent:'space-between'
              }}>
                <Typography noWrap>
                  {item.product.name}
                </Typography>
                <Typography noWrap>
                  {item.quantity}
                </Typography>
              </ul>
            ))}
          </ul>
          <Link to="/cart" style={{ textDecoration: 'none' }}>
            <strong className='btn'>Lihat Semua</strong>
          </Link>
        </Paper>
      </Popper>
    </>
  );
};