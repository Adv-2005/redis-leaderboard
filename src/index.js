import express from 'express';
import Redis from 'ioredis';
import {Server} from 'socket.io';
import http from 'http';
import cors from 'cors';



const app = express();  
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000"
}));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000"
  }
});

const redis = new Redis({
  host: 'localhost',
  port: 6379
});

io.on('connection', async (socket) => {
  console.log('User connected:', socket.id);

  // Send current leaderboard immediately
  const leaderboard = await getLeaderboard();

  socket.emit('leaderboard-update', leaderboard);


  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

//helper function
async function getLeaderboard() {
  const leaderboard = await redis.zrevrange(
    'leaderboard',
    0,
    9,
    'WITHSCORES'
  );

  const formattedLeaderboard = [];

  for (let i = 0; i < leaderboard.length; i += 2) {
    formattedLeaderboard.push({
      playerId: leaderboard[i],
      score: Number(leaderboard[i + 1]),
    });
  }

  return formattedLeaderboard;
}


app.post('/leaderboard/score', async (req, res) => {
    const { playerId, score } = req.body;
    if (!playerId || typeof score !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
    }   
    await redis.zincrby('leaderboard', score, playerId);
    const updatedLeaderboard = await getLeaderboard();
    io.emit('leaderboard-update', updatedLeaderboard);
    res.json({
        success: true,
        leaderboard: updatedLeaderboard
    })
});

app.get('/leaderboard', async(req,res) => {
    const leaderboard = await getLeaderboard();
    res.json(leaderboard);
});

app.get('leaderboard/rank/:userid', async(req,res)=>{
    const id = req.params.userid;
    const rank = await redis.zrevrank('leaderboard', id);
    if (rank === null) {
        res.status(404).json({ error: 'Player not found' });
    } else {
        res.json({ playerId: id, rank: rank + 1 });
    }
})

server.listen(4000, () => {
    console.log('Server is running on https://localhost:3000');
});