import { Button } from "@/components/ui/button";
import { articles, categories, shopItems } from "@/lib/data";
import { ArrowRight, Play, Heart } from "lucide-react";
import { Link } from "wouter";
import Layout from "@/components/Layout";

export default function Home() {
  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const latestArticles = articles.filter(a => a.id !== featuredArticle.id);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-banner.jpg" 
            alt="Cozy living room with morning light" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="container relative z-10 text-center text-white max-w-3xl mx-auto px-4">
          <span className="inline-block py-1 px-3 border border-white/60 rounded-full text-sm font-medium tracking-wider mb-6 backdrop-blur-sm">
            WELCOME TO DAILYGLOW
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
            Find your light, <br/> embrace your day.
          </h1>
          <p className="text-lg md:text-xl mb-10 text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-md">
            Your daily destination for wellness tips, home inspiration, and personal growth stories to help you live your best life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-medium px-8 rounded-full h-12">
              Start Reading
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/20 font-medium px-8 rounded-full h-12">
              About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">Curated Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our collection of thoughtful content designed to nurture every aspect of your life.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/${category.id}`} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 shadow-md">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-bold text-center group-hover:text-primary transition-colors">{category.name}</h3>
                <p className="text-xs text-center text-muted-foreground uppercase tracking-wider mt-1">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 bg-secondary/10">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-3xl overflow-hidden shadow-xl p-6 md:p-0">
            <div className="w-full md:w-1/2 h-[400px] md:h-[500px] relative overflow-hidden rounded-2xl md:rounded-none">
              <img 
                src={featuredArticle.imageUrl} 
                alt={featuredArticle.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold tracking-wider text-primary uppercase">
                Editor's Pick
              </div>
            </div>
            <div className="w-full md:w-1/2 md:p-12 flex flex-col items-start text-left">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="uppercase tracking-wider font-medium text-primary">{featuredArticle.category}</span>
                <span>•</span>
                <span>{featuredArticle.date}</span>
                <span>•</span>
                <span>{featuredArticle.readTime}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight text-foreground">
                {featuredArticle.title}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              <div className="flex items-center gap-4">
                <Button className="rounded-full px-8 bg-primary hover:bg-primary/90">
                  Read Article
                </Button>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${featuredArticle.author}`} alt="Author" />
                  </div>
                  <span>By {featuredArticle.author}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles - Masonry Style */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">Latest Stories</h2>
              <p className="text-muted-foreground">Fresh inspiration for your daily routine</p>
            </div>
            <Link href="/articles" className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {latestArticles.map((article) => (
              <div key={article.id} className="break-inside-avoid group cursor-pointer">
                <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border/50">
                  <div className="relative overflow-hidden">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title} 
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
                      <Heart className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary uppercase mb-3">
                      {article.category}
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-4 mt-4">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Quote Card */}
            <div className="break-inside-avoid bg-primary/10 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[300px] border border-primary/20">
              <span className="font-serif text-6xl text-primary/20 leading-none mb-4">"</span>
              <p className="font-serif text-2xl font-bold text-primary mb-6 italic">
                Happiness is not something ready made. It comes from your own actions.
              </p>
              <span className="font-hand text-xl text-muted-foreground">- Dalai Lama</span>
            </div>
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" className="rounded-full w-full">View All Stories</Button>
          </div>
        </div>
      </section>

      {/* Shop & Podcast Section */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Shop Preview */}
            <div className="lg:col-span-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-serif text-3xl font-bold text-primary">Shop Favorites</h2>
                <Link href="/shop" className="text-sm font-medium hover:text-primary underline decoration-1 underline-offset-4">
                  Visit Shop
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {shopItems.map((item) => (
                  <div key={item.id} className="group cursor-pointer">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl mb-4 bg-gray-100">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <Button className="w-full bg-white/90 text-primary hover:bg-white shadow-md backdrop-blur-sm">
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                    <h3 className="font-medium text-lg">{item.name}</h3>
                    <p className="text-muted-foreground">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Podcast Widget */}
            <div className="lg:col-span-4">
              <div className="bg-secondary/20 rounded-3xl p-8 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-10 -mt-10 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full -ml-10 -mb-10 blur-xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-bold tracking-widest uppercase text-primary">New Episode</span>
                  </div>
                  
                  <h3 className="font-serif text-3xl font-bold mb-4">The DailyGlow Podcast</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Join us every Tuesday for honest conversations about life, wellness, and finding joy in the little things.
                  </p>
                  
                  <div className="bg-white rounded-xl p-4 shadow-sm mb-8 flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Ep. 42 • 45 min</p>
                      <p className="font-bold text-sm line-clamp-1">Finding Balance in a Chaotic World</p>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full h-12 mt-auto">
                    Listen Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
