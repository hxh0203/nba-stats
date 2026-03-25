'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { 
  CircleDot,
  Trophy, 
  Newspaper, 
  Clock,
  Star
} from 'lucide-react'

// 模拟数据 - 今日比赛
const todayGames = [
  {
    id: 1,
    homeTeam: {
      name: '湖人',
      abbreviation: 'LAL',
      score: 115,
      record: '45-28',
      logo: 'https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg'
    },
    awayTeam: {
      name: '勇士',
      abbreviation: 'GSW',
      score: 112,
      record: '42-31',
      logo: 'https://cdn.nba.com/logos/nba/1610612744/primary/L/logo.svg'
    },
    status: '已结束',
    time: '10:30'
  },
  {
    id: 2,
    homeTeam: {
      name: '凯尔特人',
      abbreviation: 'BOS',
      score: 128,
      record: '57-16',
      logo: 'https://cdn.nba.com/logos/nba/1610612738/primary/L/logo.svg'
    },
    awayTeam: {
      name: '雄鹿',
      abbreviation: 'MIL',
      score: 119,
      record: '48-25',
      logo: 'https://cdn.nba.com/logos/nba/1610612749/primary/L/logo.svg'
    },
    status: '已结束',
    time: '08:00'
  },
  {
    id: 3,
    homeTeam: {
      name: '掘金',
      abbreviation: 'DEN',
      score: 0,
      record: '51-22',
      logo: 'https://cdn.nba.com/logos/nba/1610612743/primary/L/logo.svg'
    },
    awayTeam: {
      name: '太阳',
      abbreviation: 'PHX',
      score: 0,
      record: '36-37',
      logo: 'https://cdn.nba.com/logos/nba/1610612756/primary/L/logo.svg'
    },
    status: '今日 10:00',
    time: '10:00'
  },
  {
    id: 4,
    homeTeam: {
      name: '热火',
      abbreviation: 'MIA',
      score: 0,
      record: '38-35',
      logo: 'https://cdn.nba.com/logos/nba/1610612748/primary/L/logo.svg'
    },
    awayTeam: {
      name: '76人',
      abbreviation: 'PHI',
      score: 0,
      record: '35-38',
      logo: 'https://cdn.nba.com/logos/nba/1610612755/primary/L/logo.svg'
    },
    status: '今日 08:30',
    time: '08:30'
  }
]

// 模拟数据 - 热门球员
const topPlayers = [
  {
    id: 1,
    name: '尼古拉·约基奇',
    team: '掘金',
    position: 'C',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203999.png',
    ppg: 26.4,
    rpg: 12.3,
    apg: 9.0,
    rating: 98
  },
  {
    id: 2,
    name: '卢卡·东契奇',
    team: '独行侠',
    position: 'PG',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1629029.png',
    ppg: 33.9,
    rpg: 9.2,
    apg: 9.8,
    rating: 97
  },
  {
    id: 3,
    name: '吉安尼斯·安特托昆博',
    team: '雄鹿',
    position: 'PF',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/203507.png',
    ppg: 30.1,
    rpg: 11.8,
    apg: 6.5,
    rating: 96
  },
  {
    id: 4,
    name: '沙伊·吉尔杰斯-亚历山大',
    team: '雷霆',
    position: 'SG',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628983.png',
    ppg: 30.5,
    rpg: 5.6,
    apg: 6.2,
    rating: 95
  },
  {
    id: 5,
    name: '杰森·塔图姆',
    team: '凯尔特人',
    position: 'SF',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/1628366.png',
    ppg: 26.9,
    rpg: 8.1,
    apg: 4.6,
    rating: 95
  },
  {
    id: 6,
    name: '勒布朗·詹姆斯',
    team: '湖人',
    position: 'SF',
    avatar: 'https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png',
    ppg: 25.0,
    rpg: 7.3,
    apg: 8.3,
    rating: 93
  }
]

// 模拟数据 - 联赛新闻
const leagueNews = [
  {
    id: 1,
    title: '凯尔特人常规赛第一，锁定季后赛主场优势',
    content: '凯尔特人击败雄鹿后，提前锁定常规赛东部第一，将在季后赛中拥有全部主场优势。球队本赛季表现稳定，被视为夺冠大热门。',
    source: 'NBA官网',
    time: '2小时前',
    category: '季后赛'
  },
  {
    id: 2,
    title: '詹姆斯称本赛季是挑战，目标冲击总冠军',
    content: '湖人球星勒布朗·詹姆斯在接受采访时表示，本赛季球队面临很多挑战，但团队凝聚力很强，目标仍然是冲击总冠军。',
    source: 'ESPN',
    time: '4小时前',
    category: '访谈'
  },
  {
    id: 3,
    title: '约基奇有望蝉联MVP，本赛季数据依旧华丽',
    content: '掘金中锋尼古拉·约基奇本赛季再次打出场均三双级别表现，球队战绩稳居西部第一，三连MVP机会很大。',
    source: '美联社',
    time: '6小时前',
    category: '奖项'
  },
  {
    id: 4,
    title: '勇士击败湖人后升至西部第六',
    content: '勇士在客场力克湖人，战绩反超对手上升至西部第六。库里本场砍下32分，表现依旧强势。',
    source: '体育画报',
    time: '昨天',
    category: '战报'
  }
]

// 联盟排名数据
const conferenceStandings = [
  {
    conference: '东部',
    teams: [
      { rank: 1, name: '凯尔特人', record: '57-16', gamesBehind: '-' },
      { rank: 2, name: '雄鹿', record: '48-25', gamesBehind: '9.0' },
      { rank: 3, name: '尼克斯', record: '46-27', gamesBehind: '11.0' },
      { rank: 4, name: '骑士', record: '44-29', gamesBehind: '13.0' },
      { rank: 5, name: '步行者', record: '41-32', gamesBehind: '16.0' },
    ]
  },
  {
    conference: '西部',
    teams: [
      { rank: 1, name: '掘金', record: '51-22', gamesBehind: '-' },
      { rank: 2, name: '雷霆', record: '49-24', gamesBehind: '2.0' },
      { rank: 3, name: '森林狼', record: '47-26', gamesBehind: '4.0' },
      { rank: 4, name: '快船', record: '46-27', gamesBehind: '5.0' },
      { rank: 5, name: '独行侠', record: '45-28', gamesBehind: '6.0' },
    ]
  }
]

export default function Home() {
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      }))
    }
    updateTime()
    const timer = setInterval(updateTime, 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <CircleDot className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-white">
                NBA 资讯
              </h1>
            </div>
            <div className="text-sm text-gray-400 hidden sm:block">
              {currentTime}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - 移动端单列 */}
      <main className="max-w-3xl mx-auto px-4 py-4">
        {/* 今日比赛 */}
        <Card className="mb-4 border border-gray-100 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <CircleDot className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-base">今日比赛</CardTitle>
                <p className="text-sm text-gray-500">{currentTime}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayGames.map((game) => (
                <div 
                  key={game.id} 
                  className="p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  {/* 主队 */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <img 
                        src={game.homeTeam.logo} 
                        alt={game.homeTeam.name} 
                        className="w-8 h-8 object-contain"
                      />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{game.homeTeam.name}</div>
                        <div className="text-xs text-gray-500">{game.homeTeam.record}</div>
                      </div>
                    </div>
                    <div className="text-xl font-bold text-gray-900">
                      {game.status === '已结束' ? game.homeTeam.score : ''}
                    </div>
                  </div>
                  
                  {/* 客队 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <img 
                        src={game.awayTeam.logo} 
                        alt={game.awayTeam.name} 
                        className="w-8 h-8 object-contain"
                      />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{game.awayTeam.name}</div>
                        <div className="text-xs text-gray-500">{game.awayTeam.record}</div>
                      </div>
                    </div>
                    <div className="text-xl font-bold text-gray-900">
                      {game.status === '已结束' ? game.awayTeam.score : ''}
                    </div>
                  </div>

                  {/* 状态 */}
                  <div className="mt-2 flex items-center justify-center">
                    <Badge className={`${
                      game.status === '已结束' 
                        ? 'bg-gray-100 text-gray-600' 
                        : 'bg-orange-500 text-white'
                    }`}>
                      {game.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 联盟排名 */}
        <Card className="mb-4 border border-gray-100 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-base">联盟排名</CardTitle>
                <p className="text-sm text-gray-500">东西部前五</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {conferenceStandings.map((conf) => (
                <div key={conf.conference}>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">{conf.conference}</h4>
                  <div className="space-y-2">
                    {conf.teams.map((team) => (
                      <div key={team.rank} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-3">
                          <span className="w-6 text-center font-semibold text-gray-500">{team.rank}</span>
                          <span className="text-gray-800">{team.name}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="font-medium text-gray-800">{team.record}</span>
                          <span className="text-gray-500 text-xs">{team.gamesBehind}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 球星排行榜 */}
        <Card className="mb-4 border border-gray-100 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-base">球星榜</CardTitle>
                <p className="text-sm text-gray-500">本赛季 MVP 候选人</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPlayers.map((player) => (
                <div 
                  key={player.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <img 
                    src={player.avatar} 
                    alt={player.name}
                    className="w-12 h-12 rounded-full object-cover bg-gray-100"
                    onError={(e) => {
                      // 如果加载失败，隐藏图片显示缩写
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {player.name}
                      </h4>
                      <Badge className="bg-black text-white text-xs">
                        {player.rating}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500 mb-1">
                      {player.team} • {player.position}
                    </div>
                    <div className="flex space-x-3">
                      <div className="text-center">
                        <div className="text-sm font-bold text-gray-800">{player.ppg}</div>
                        <div className="text-xs text-gray-500">得分</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold text-gray-800">{player.rpg}</div>
                        <div className="text-xs text-gray-500">篮板</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold text-gray-800">{player.apg}</div>
                        <div className="text-xs text-gray-500">助攻</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 最新新闻 */}
        <Card className="mb-4 border border-gray-100 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <Newspaper className="w-4 h-4 text-white" />
              </div>
              <div>
                <CardTitle className="text-base">最新消息</CardTitle>
                <p className="text-sm text-gray-500">联盟资讯</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leagueNews.map((news) => (
                <div 
                  key={news.id}
                  className="p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-semibold text-gray-900 leading-relaxed">
                      {news.title}
                    </h4>
                    <Badge className="bg-gray-100 text-gray-600 text-xs flex-shrink-0 ml-2">
                      {news.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                    {news.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{news.source}</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {news.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-10 text-center text-sm text-gray-400">
          <p>🏀 NBA 资讯快报 · 数据仅供参考</p>
          <p className="mt-1">更新时间: {currentTime}</p>
        </div>
      </main>
    </div>
  )
}
