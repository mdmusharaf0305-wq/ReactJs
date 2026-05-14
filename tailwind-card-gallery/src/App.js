
import './App.css';
import Card from './Card';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-wrap p-4 item-center justify-center ">
    <div className="text-center mb-6">
        <h1 className='text-4xl font-bold mb-4 text-zinc-900 mt-4 text-orange-700'>My Favourite Anime Characters</h1>
        <p className='text-xl font-bold mb-4 text-zinc-900 text-zinc-900'>Here are some of my favourite anime characters</p>
        <p className='text-xl font-bold text-zinc-900 text-zinc-900'>I admire Goku out of all, then Luffy</p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
      <Card
          img='https://images8.alphacoders.com/134/thumbbig-1342990.webp'
          title='Goku'
          description='Goku is the GOAT of Anime'
        />
         <Card
          img='https://images5.alphacoders.com/134/thumbbig-1345309.webp'
          title='Strawhats'
          description='OnePiece is the GOAT anime of all time.'
        />
        <Card
          img='https://images3.alphacoders.com/192/thumbbig-192129.webp'
          title='Light-Kira'
          description='Light-Kira is a detective who fights demons with his water blade technique.'
        />
        <Card
          img='https://images7.alphacoders.com/136/thumbbig-1360771.webp'
          title='Tanjiro'
          description='Tanjiro is a demon slayer who fights demons with his water blade technique.'
        />
       
        <Card
          img='https://images4.alphacoders.com/804/thumbbig-80406.webp'
          title='Ichigo'
          description='Ichigo is a soul reaper who fights demons with his Zanpakuto.'
        />
      
      </div>
      
    </div>
  );
}

export default App;
