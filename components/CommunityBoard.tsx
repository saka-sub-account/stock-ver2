
import React, { useState } from 'react';
import { CommunityPost } from '../types';
import { MapPin, Gift, AlertOctagon, HeartHandshake, MessageCircle, Send, Check } from 'lucide-react';
import { Button } from './Button';

interface CommunityBoardProps {
  posts: CommunityPost[];
  isEmergency: boolean;
  onPostSOS: (message: string) => void;
  onClaim: (postId: string) => void;
}

export const CommunityBoard: React.FC<CommunityBoardProps> = ({ posts, isEmergency, onPostSOS, onClaim }) => {
  const [sosMessage, setSosMessage] = useState('');

  // Daily Mode: Give Away (Food Loss Matching)
  if (!isEmergency) {
    const activePosts = posts.filter(p => p.type === 'give' && p.status === 'open');
    
    return (
      <div className="p-4 space-y-6 pb-24">
        <div className="bg-brand-50 border border-brand-100 rounded-xl p-5 shadow-sm">
           <div className="flex items-center gap-2 mb-2">
              <HeartHandshake className="text-brand-500" size={24} />
              <h2 className="text-xl font-bold text-brand-900">ご近所おすそわけ</h2>
           </div>
           <p className="text-sm text-brand-700 leading-relaxed">
             「買いすぎた」「食べきれない」を備蓄品をご近所さんとシェア。
             <br />在庫画面の「おすそわけ」ボタンから出品できます。
           </p>
        </div>

        <h3 className="font-bold text-lg text-stone-700 flex items-center gap-2">
           <MapPin size={18} /> 近隣の出品リスト
        </h3>

        {activePosts.length === 0 ? (
           <div className="text-center py-12 text-stone-400 border-2 border-dashed border-stone-200 rounded-xl">
             <Gift size={48} className="mx-auto mb-2 opacity-50" />
             <p>現在、おすそわけはありません。</p>
           </div>
        ) : (
           <div className="grid gap-4">
              {activePosts.map(post => (
                 <div key={post.id} className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                       <div className="flex items-center gap-2">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${post.user === 'あなた' ? 'bg-brand-500 text-white' : 'bg-brand-100 text-brand-600'}`}>
                            {post.user.slice(0, 1)}
                          </span>
                          <div>
                             <p className="text-xs text-stone-500">{post.user}</p>
                             <p className="text-xs font-medium bg-stone-100 px-1.5 rounded inline-block">{post.distance}</p>
                          </div>
                       </div>
                       <span className="text-xs text-stone-400">{post.createdAt}</span>
                    </div>
                    
                    <div className="mb-3">
                       <h4 className="font-bold text-lg">{post.itemName}</h4>
                       <p className="text-sm text-stone-600">
                         {post.quantity}{post.unit} • {post.message || 'もらってください！'}
                       </p>
                    </div>

                    {post.user !== 'あなた' ? (
                        <Button 
                        size="sm" 
                        onClick={() => onClaim(post.id)}
                        className="mt-auto w-full"
                        >
                        受け取る
                        </Button>
                    ) : (
                        <div className="mt-auto w-full text-center text-xs text-stone-400 py-2 bg-stone-50 rounded border border-stone-100">
                            出品中
                        </div>
                    )}
                 </div>
              ))}
           </div>
        )}
      </div>
    );
  }

  // Emergency Mode: SOS & Offer
  const sosPosts = posts.filter(p => p.type === 'sos' && p.status === 'open');
  const offerPosts = posts.filter(p => p.type === 'offer' && p.status === 'open');

  return (
    <div className="p-4 space-y-6 pb-24 bg-stone-900 min-h-full text-stone-100">
       {/* SOS Input Area */}
       <div className="bg-red-900/30 border border-red-800 p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-3 text-red-400 font-bold">
             <AlertOctagon size={24} />
             <span>SOSビーコン発信</span>
          </div>
          <p className="text-xs text-red-200/70 mb-3">
             不足している物資や緊急の助けが必要な場合、近隣住民に通知します。
          </p>
          <div className="flex gap-2">
             <input 
               type="text" 
               value={sosMessage}
               onChange={(e) => setSosMessage(e.target.value)}
               placeholder="例: 水が足りません。おむつSサイズ..."
               className="flex-1 bg-black/40 border border-red-900/50 rounded-lg px-3 py-2 text-sm text-white placeholder-red-200/30 focus:outline-none focus:border-red-500"
             />
             <button 
               onClick={() => { if(sosMessage) { onPostSOS(sosMessage); setSosMessage(''); } }}
               className="bg-red-600 hover:bg-red-500 text-white px-4 rounded-lg flex items-center justify-center"
             >
               <Send size={18} />
             </button>
          </div>
       </div>

       {/* Map Visualization (Mock List) */}
       <div>
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
             <MapPin className="text-stone-400" /> 近隣の状況マップ
          </h3>
          
          <div className="space-y-4">
             {/* SOS List */}
             {sosPosts.map(post => (
                <div key={post.id} className="relative pl-4 border-l-2 border-red-500">
                   <div className="bg-stone-800 p-3 rounded-r-lg border border-stone-700">
                      <div className="flex justify-between items-start">
                         <span className="text-red-400 font-bold text-sm flex items-center gap-1">
                            <AlertOctagon size={14} /> SOS
                         </span>
                         <span className="text-xs text-stone-500">{post.distance}</span>
                      </div>
                      <p className="font-bold mt-1">{post.itemName}</p>
                      <div className="mt-2 flex justify-end">
                        {post.user !== 'あなた' && (
                            <button onClick={() => onClaim(post.id)} className="text-xs bg-stone-700 hover:bg-stone-600 px-3 py-1.5 rounded flex items-center gap-1">
                                <MessageCircle size={12} /> 連絡する
                            </button>
                        )}
                      </div>
                   </div>
                   <div className="absolute top-3 -left-[5px] w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
                </div>
             ))}

             {/* Offer List */}
             {offerPosts.map(post => (
                <div key={post.id} className="relative pl-4 border-l-2 border-green-500">
                   <div className="bg-stone-800 p-3 rounded-r-lg border border-stone-700">
                      <div className="flex justify-between items-start">
                         <span className="text-green-400 font-bold text-sm flex items-center gap-1">
                            <HeartHandshake size={14} /> 提供
                         </span>
                         <span className="text-xs text-stone-500">{post.distance}</span>
                      </div>
                      <p className="font-bold mt-1">{post.itemName} <span className="text-sm font-normal">({post.quantity}{post.unit})</span></p>
                      <p className="text-xs text-stone-400 mt-1">{post.message}</p>
                      <div className="mt-2 flex justify-end">
                        {post.user !== 'あなた' ? (
                             <button onClick={() => onClaim(post.id)} className="text-xs bg-green-900/50 hover:bg-green-900 text-green-100 px-3 py-1.5 rounded flex items-center gap-1 border border-green-800">
                                <Check size={12} /> 受け取る
                             </button>
                        ) : (
                             <span className="text-xs text-stone-500 bg-stone-900 px-2 py-1 rounded">自分の投稿</span>
                        )}
                      </div>
                   </div>
                   <div className="absolute top-3 -left-[5px] w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};
