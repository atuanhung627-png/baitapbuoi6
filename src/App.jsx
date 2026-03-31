import kiem from './assets/anh.png';
import tuan from './assets/tuan.jpg';
import nam from './assets/nam.jpg';
import ath from './assets/ath.jpg';
import loi from './assets/loi.jpg';
import trung from './assets/trung.jpg';
import binh from './assets/binh.jpg';
import khanh from './assets/khanh.jpg';
import huy from './assets/huy.jpg';
import { ThongTin } from './yeu/Kiem.jsx';
import './App.css';

function App() {
  return (
    <>
      <div id="grid-menber0">
        <ThongTin
          avatar={loi}
          hovaten="Lợi"
          donvicongtac="Campuchia"
        />
        <ThongTin
          avatar={nam}
          hovaten="Nguyễn Hoàng Nam"
          donvicongtac="Phú Quốc"
        />
        <ThongTin
          avatar={binh}
          hovaten="Đinh Thanh Bình"
          donvicongtac="Bình Định"
        />
        <ThongTin
          avatar={ath}
          hovaten="A Tuấn Hưng"
          donvicongtac="Đak Tô"
        />
        <ThongTin
          avatar={tuan}
          hovaten="A Tuấn"
          donvicongtac="Rờ Kơi"
        />
        <ThongTin
          avatar={huy}
          hovaten="Trương Gia Huy"
          donvicongtac="Gia Lai"
        />
        <ThongTin
          avatar={khanh}
          hovaten="Trần Đình Khánh"
          donvicongtac="Hà Nội"
        />
        <ThongTin
          avatar={trung}
          hovaten="Đào Nguyên Trung"
          donvicongtac="Phú Yên"
        />
        <ThongTin
          avatar={kiem}
          hovaten="A Tổ"
          donvicongtac="Gia Lai"
        />
      </div>
    </>
  )
}

export default App;