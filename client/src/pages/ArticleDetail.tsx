import { useRoute } from "wouter";
import { articles } from "@/lib/data";
import Layout from "@/components/Layout";
import NotFound from "@/pages/NotFound";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, Share2, Bookmark, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ArticleDetail() {
  const [match, params] = useRoute("/article/:id");
  
  if (!match) return <NotFound />;
  
  const article = articles.find(a => a.id === params.id);
  
  if (!article) return <NotFound />;

  // Mock content for the article
  const content = (
    <div className="prose prose-lg prose-stone max-w-none">
      <p className="lead text-xl md:text-2xl font-serif text-muted-foreground mb-8">
        {article.excerpt}
      </p>
      
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      
      <h2 className="font-serif text-3xl mt-12 mb-6 text-primary">Finding Your Center</h2>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
      
      <blockquote className="border-l-4 border-primary pl-6 italic text-xl my-10 bg-secondary/10 p-6 rounded-r-lg">
        "The journey of a thousand miles begins with a single step. Take that step today with intention and grace."
      </blockquote>
      
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
      </p>
      
      <div className="my-12">
        <img 
          src="https://images.unsplash.com/photo-1516641396056-0ce60a85d49f?q=80&w=2070&auto=format&fit=crop" 
          alt="Peaceful moment" 
          className="w-full rounded-2xl shadow-lg"
        />
        <p className="text-sm text-center text-muted-foreground mt-4 italic">Taking a moment to breathe and reflect.</p>
      </div>
      
      <h2 className="font-serif text-3xl mt-12 mb-6 text-primary">Practical Steps for Daily Growth</h2>
      <ul className="list-none space-y-4 pl-0">
        <li className="flex items-start gap-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm mt-1">1</span>
          <span><strong>Start with gratitude.</strong> Write down three things you are thankful for every morning.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm mt-1">2</span>
          <span><strong>Move your body.</strong> Even 10 minutes of stretching can change your entire mindset.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm mt-1">3</span>
          <span><strong>Disconnect to reconnect.</strong> Set aside phone-free time before bed.</span>
        </li>
      </ul>
      
      <p className="mt-8">
        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
      </p>
    </div>
  );

  return (
    <Layout>
      <article className="pb-20">
        {/* Article Header */}
        <div className="bg-secondary/10 py-16 md:py-24">
          <div className="container max-w-4xl mx-auto text-center">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-8 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
            </Link>
            
            <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider text-primary uppercase mb-6">
              <span className="bg-white/50 px-3 py-1 rounded-full">{article.category}</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight text-foreground">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white overflow-hidden shadow-sm">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author}`} alt="Author" />
                </div>
                <span className="font-medium text-foreground">{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Article Image */}
        <div className="container max-w-5xl mx-auto -mt-12 mb-16 px-4">
          <div className="aspect-video w-full overflow-hidden rounded-3xl shadow-xl">
            <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content & Sidebar Layout */}
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8">
              {content}
              
              {/* Tags & Share */}
              <div className="border-t border-b border-border py-8 my-12 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex gap-2">
                  {['Mindfulness', 'Self Care', 'Lifestyle'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-xs font-medium hover:bg-secondary/30 cursor-pointer transition-colors">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="rounded-full gap-2">
                    <Share2 className="h-4 w-4" /> Share
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full gap-2">
                    <Bookmark className="h-4 w-4" /> Save
                  </Button>
                </div>
              </div>
              
              {/* Author Bio */}
              <div className="bg-secondary/5 rounded-2xl p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-4 border-white shadow-sm">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author}`} alt="Author" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold mb-2">About {article.author}</h3>
                  <p className="text-muted-foreground mb-4">
                    A wellness enthusiast and writer passionate about helping others find balance in their daily lives. 
                    Loves matcha lattes, morning yoga, and slow Sundays.
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary font-bold">View all posts</Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-12">
              {/* About Widget */}
              <div className="bg-white border border-border rounded-2xl p-8 text-center shadow-sm">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-4 border-secondary/20">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop" alt="Editor" className="w-full h-full object-cover" />
                </div>
                <span className="font-hand text-2xl text-primary block mb-2">Hi, I'm Emma!</span>
                <p className="text-muted-foreground text-sm mb-6">
                  Welcome to DailyGlow. I created this space to share the little things that make life beautiful.
                </p>
                <Button variant="outline" className="rounded-full w-full border-primary text-primary hover:bg-primary hover:text-white">
                  More About Me
                </Button>
              </div>

              {/* Popular Posts */}
              <div>
                <h3 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-primary"></span>
                  Popular Posts
                </h3>
                <div className="space-y-6">
                  {articles.slice(0, 3).map((post, idx) => (
                    <Link key={post.id} href={`/article/${post.id}`} className="flex gap-4 group cursor-pointer">
                      <span className="text-4xl font-serif font-bold text-border group-hover:text-primary/20 transition-colors">0{idx + 1}</span>
                      <div>
                        <h4 className="font-bold leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{post.category}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter Widget */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                  <h3 className="font-serif text-2xl font-bold mb-2">Join the Club</h3>
                  <p className="text-primary-foreground/80 text-sm mb-6">
                    Get your weekly dose of inspiration delivered straight to your inbox.
                  </p>
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="w-full bg-white/10 border border-white/20 rounded-md px-4 py-2 mb-3 placeholder:text-white/50 focus:outline-none focus:bg-white/20 text-white"
                  />
                  <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Categories Cloud */}
              <div>
                <h3 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-primary"></span>
                  Explore
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Wellness', 'Home Decor', 'Productivity', 'Recipes', 'Travel', 'Self Care', 'Books', 'Morning Routine'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-background border border-border rounded-full text-xs font-medium hover:border-primary hover:text-primary cursor-pointer transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </Layout>
  );
}
