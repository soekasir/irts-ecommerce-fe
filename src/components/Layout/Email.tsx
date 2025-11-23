import { useEffect, useRef, useState } from 'react';
import { Badge, Box, ClickAwayListener, Paper, Popper, Tooltip, Typography } from '@mui/material';
import { backendApi, socket } from '../../modules/Axios/AxiosService';
import Container from 'typedi';
import { useNavigate } from 'react-router-dom';
import { AlertService } from '../Alert';
import AuthService from '../../modules/Auth/AuthServices';
import { FaBell, FaEnvelope, FaShoppingCart } from 'react-icons/fa';

export const EmailIcon = () => {
  const auth=Container.get(AuthService);
  const alert=Container.get(AlertService);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const [items, setItems] = useState<any[]>([]);

  const load=(userId:string)=>{
    backendApi.get('/notification',{
      params:{
        search: userId,
        page:1,
        limit: 10
      }
    }).then((res)=>{
      setItems(res.data.data);
    })
  }

  useEffect(() => {
    // Subscribe Notification
    const userId=auth.data?.user.id
    if(userId){
      socket.emit('register', userId);

      load(userId);

      if (Notification.permission !== 'granted') {
        Notification.requestPermission();
      }

      socket.on('newNotification', (notif) => {
        setItems((prev) => [notif, ...prev]);

        alert.log("info",notif.eventName,notif.content)

        if (Notification.permission === 'granted') {
          new Notification(notif.eventName || 'Notifikasi Baru', {
            body: notif.content,
            icon: '/favicon.ico', // Ganti dengan ikon notifikasi kamu
          });
        }

      });
  
      return () => {
        socket.off('newNotification');
      };
    }
  }, [auth.data?.user.id]);

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  const unreadCount = items.filter((n) => !n.isRead).length;

  const navigate = useNavigate();
  const onClick = (url: string) => {
    navigate(url)
  };

  const testNewTotification=()=>{
    const userId=auth.data?.user.id
    socket.emit('newNotification', {
      recipient:userId,
      content:'test '+items.length,
      eventName:'test',
      url:'/ticket-psb'
    });
  }

  return (
    <>
      <ClickAwayListener onClickAway={handleClose}>
        <Box ref={anchorRef} sx={{ cursor: 'pointer' }} onClick={handleToggle}>
          <Tooltip title="Click to view Email" arrow>
            <Badge badgeContent={unreadCount} color="error" showZero={false}>
              <FaEnvelope size={18} />
            </Badge>
          </Tooltip>
          {/* <i className="pi pi-plus-circle" onClick={testNewTotification} style={{ fontSize: '1.5rem', color: 'white' }}></i> */}
        </Box>
      </ClickAwayListener>

      <Popper open={open} anchorEl={anchorRef.current} placement="bottom-start" sx={{position:'relative'}}>
        <Paper elevation={3} sx={{ p: 2, minWidth: 300, marginTop: '1.5rem', maxWidth:'240px'}}>
          <strong>Email</strong>
          <ul style={{ margin: 0, padding: '0.5rem', display:'flex', gap:'8px', flexDirection:'column' }}>
            {items.map((item, index) => (
              <ul key={index} className='btn pa-2' onClick={() => onClick(item.url)}>
                <Typography noWrap>
                {item.content}
                </Typography>
              </ul>
            ))}
          </ul>
        </Paper>
      </Popper>
    </>
  );
};