import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Heart, Utensils, PartyPopper } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState(1);
  const [noCount, setNoCount] = useState(0);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    food: null,
    activity: null
  });
  const [isSending, setIsSending] = useState(false);

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const fireConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const handleYesClick = () => {
    fireConfetti();
    nextStep();
  };

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const sendEmailAndFinish = async () => {
    setIsSending(true);
    
    // Ánh xạ id sang tên hiển thị
    const foodName = { jollibee: 'Jollibee', comtam: 'Cơm Tấm', launuong: 'Lẩu Nướng', pizza: 'Pizza' }[formData.food];
    const activityName = { xemphim: 'Xem Phim', karaoke: 'Karaoke', didao: 'Đi dạo' }[formData.activity];

    try {
      // Thay YOUR_ACCESS_KEY bằng khóa bạn lấy từ web3forms
      const accessKey = "a3c7e9cc-6888-4665-a99e-75c4b821dc07"; 
      
      // Nếu chưa điền key thì bỏ qua việc gửi email để không lỗi app
      if (accessKey !== "YOUR_ACCESS_KEY") {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: "🎉 Tin chuẩn chưa anh! Bạn có một cuộc hẹn mới!",
            message: `Ting ting! Đối tác đã chốt kèo hẹn hò với bạn:\n\n📅 Ngày: ${formData.date}\n⏰ Giờ: ${formData.time}\n🍽️ Món ăn: ${foodName}\n🎈 Hoạt động: ${activityName}\n\nChuẩn bị đồ đẹp đi chơi thôi!`,
          }),
        });
      }
    } catch (error) {
      console.error("Lỗi khi gửi email:", error);
    } finally {
      setIsSending(false);
      nextStep();
      fireConfetti();
    }
  };

  const getNoButtonText = () => {
    const phrases = [
      "Are you sure?",
      "Thật sự sure không?",
      "Nghĩ lại đi mà :(",
      "Đừng bấm nút này nữa!",
      "Trái tim tui tan nát đó",
      "Xin hãy bấm Yes 😭",
      "Hết cơ hội rồi, Yes thôi!"
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  const renderStep1 = () => {
    const yesButtonSize = noCount * 20 + 16;
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        exit={{ opacity: 0, y: -20 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
      >
        <img 
          src="/bear-hug.gif" 
          alt="cute bear" 
          style={{ width: '200px', borderRadius: '20px' }} 
        />
        <h1>Will you go on a date with me? 🥺</h1>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          <motion.button
            className="btn btn-primary"
            style={{ fontSize: `${yesButtonSize}px`, padding: `${noCount * 5 + 10}px ${noCount * 10 + 20}px` }}
            onClick={handleYesClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Yes! 💖
          </motion.button>
          <motion.button
            className="btn btn-secondary"
            onClick={handleNoClick}
            animate={{
              x: noCount > 0 && noCount < 6 ? [0, 10, -10, 10, 0] : 0
            }}
            transition={{ duration: 0.5 }}
            style={{ 
              display: noCount >= 6 ? 'none' : 'block'
            }}
          >
            {getNoButtonText()}
          </motion.button>
        </div>
      </motion.div>
    );
  };

  const renderStep2 = () => {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0, scale: 1.2 }}
        transition={{ type: "spring", bounce: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
      >
        <img src="/happy.gif" alt="happy bear" style={{ width: '250px', borderRadius: '20px' }} />
        <h1>YAYYYYY! 🥰🎉</h1>
        <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>Tui biết là bạn sẽ đồng ý mà!</p>
        <button 
          className="btn btn-primary" 
          onClick={nextStep}
          style={{ marginTop: '1rem', fontSize: '1.5rem' }}
        >
          Lên kèo thôi 🚀
        </button>
      </motion.div>
    );
  };

  const renderStep3 = () => {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        exit={{ opacity: 0, x: -50 }}
      >
        <h1>When should our adventure begin? ⏰</h1>
        <div className="datetime-container">
          <div className="input-group">
            <label><Calendar size={18} style={{display: 'inline', marginRight: '5px'}}/> Date</label>
            <input 
              type="date" 
              value={formData.date} 
              onChange={(e) => setFormData({...formData, date: e.target.value})} 
            />
          </div>
          <div className="input-group">
            <label><Clock size={18} style={{display: 'inline', marginRight: '5px'}}/> Time</label>
            <input 
              type="time" 
              value={formData.time} 
              onChange={(e) => setFormData({...formData, time: e.target.value})} 
            />
          </div>
        </div>
        <div className="actions">
          <button 
            className="btn btn-primary" 
            onClick={nextStep}
            disabled={!formData.date || !formData.time}
            style={{ opacity: (!formData.date || !formData.time) ? 0.5 : 1 }}
          >
            Next ➡️
          </button>
        </div>
      </motion.div>
    );
  };

  const renderStep4 = () => {
    const foods = [
      { id: 'jollibee', name: 'Jollibee 🍗', emoji: '🍗' },
      { id: 'comtam', name: 'Cơm Tấm 🍛', emoji: '🍛' },
      { id: 'launuong', name: 'Lẩu Nướng 🍲', emoji: '🍲' },
      { id: 'pizza', name: 'Pizza 🍕', emoji: '🍕' }
    ];

    return (
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        exit={{ opacity: 0, x: -50 }}
      >
        <h1>What are we eating? 🤤</h1>
        <div className="grid-container">
          {foods.map((food) => (
            <div 
              key={food.id}
              className={`option-card ${formData.food === food.id ? 'selected' : ''}`}
              onClick={() => setFormData({...formData, food: food.id})}
            >
              <div className="emoji-lg">{food.emoji}</div>
              <h3>{food.name}</h3>
            </div>
          ))}
        </div>
        <div className="actions">
          <button className="btn btn-secondary" onClick={prevStep}>Back</button>
          <button 
            className="btn btn-primary" 
            onClick={nextStep}
            disabled={!formData.food}
            style={{ opacity: !formData.food ? 0.5 : 1 }}
          >
            Next ➡️
          </button>
        </div>
      </motion.div>
    );
  };

  const renderStep5 = () => {
    const activities = [
      { id: 'xemphim', name: 'Xem Phim 🎬', emoji: '🍿' },
      { id: 'karaoke', name: 'Karaoke 🎤', emoji: '🎶' },
      { id: 'didao', name: 'Đi dạo 🚶‍♀️', emoji: '🌅' }
    ];

    return (
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        exit={{ opacity: 0, x: -50 }}
      >
        <h1>What's the plan? ✨</h1>
        <div className="grid-container" style={{ gridTemplateColumns: 'repeat(1, 1fr)' }}>
          {activities.map((activity) => (
            <div 
              key={activity.id}
              className={`option-card ${formData.activity === activity.id ? 'selected' : ''}`}
              onClick={() => setFormData({...formData, activity: activity.id})}
              style={{ flexDirection: 'row', justifyContent: 'flex-start', padding: '1rem 2rem', gap: '1.5rem' }}
            >
              <div className="emoji-lg" style={{ margin: 0 }}>{activity.emoji}</div>
              <h3>{activity.name}</h3>
            </div>
          ))}
        </div>
        <div className="actions">
          <button className="btn btn-secondary" onClick={prevStep}>Back</button>
          <button 
            className="btn btn-primary" 
            onClick={sendEmailAndFinish}
            disabled={!formData.activity || isSending}
            style={{ opacity: (!formData.activity || isSending) ? 0.5 : 1 }}
          >
            {isSending ? 'Đang gửi... 💌' : 'Finish 🎉'}
          </button>
        </div>
      </motion.div>
    );
  };

  const renderStep6 = () => {
    const foodName = { jollibee: 'Jollibee', comtam: 'Cơm Tấm', launuong: 'Lẩu Nướng', pizza: 'Pizza' }[formData.food];
    const activityName = { xemphim: 'Xem Phim', karaoke: 'Karaoke', didao: 'Đi dạo' }[formData.activity];

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ type: "spring", bounce: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <img src="/bear-kiss.gif" alt="celebration bear" style={{ width: '200px', borderRadius: '20px', marginBottom: '1rem' }} />
        <h1>YAYYY! I can't wait! 🥰</h1>
        <div className="summary-container">
          <h2>Here is our plan:</h2>
          <div className="summary-item">
            <Calendar color="var(--primary-color)" /> {formData.date}
          </div>
          <div className="summary-item">
            <Clock color="var(--primary-color)" /> {formData.time}
          </div>
          <div className="summary-item">
            <Utensils color="var(--primary-color)" /> {foodName}
          </div>
          <div className="summary-item">
            <PartyPopper color="var(--primary-color)" /> {activityName}
          </div>
        </div>
        <p style={{ marginTop: '2rem', fontWeight: 600 }}>See you then! ❤️</p>
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {step === 1 && <motion.div key="1">{renderStep1()}</motion.div>}
      {step === 2 && <motion.div key="2" style={{width: '100%'}}>{renderStep2()}</motion.div>}
      {step === 3 && <motion.div key="3" style={{width: '100%'}}>{renderStep3()}</motion.div>}
      {step === 4 && <motion.div key="4" style={{width: '100%'}}>{renderStep4()}</motion.div>}
      {step === 5 && <motion.div key="5" style={{width: '100%'}}>{renderStep5()}</motion.div>}
      {step === 6 && <motion.div key="6" style={{width: '100%'}}>{renderStep6()}</motion.div>}
    </AnimatePresence>
  );
}
