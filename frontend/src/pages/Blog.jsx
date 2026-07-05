import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Calendar, User, Clock, CheckCircle2 } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { blogArticles } from '../mock';
import { submitToSheets } from '../lib/submitToSheets';

// Formats a YYYY-MM-DD date into a friendly Indian English format.
const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

const BlogDetail = ({ article }) => {
  const related = blogArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-12 pb-10 md:pt-20 md:pb-14 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline mb-6"
              data-testid="blog-back-link"
            >
              <ArrowLeft size={16} /> Back to all articles
            </Link>
            <Badge className="mb-4">{article.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-4">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-2"><Calendar size={14} />{formatDate(article.date)}</span>
              <span className="flex items-center gap-2"><User size={14} />{article.author}</span>
              {article.readTime && <span className="flex items-center gap-2"><Clock size={14} />{article.readTime}</span>}
            </div>
          </div>
        </div>
      </section>

      {/* Banner Image */}
      <section className="container mx-auto px-4 -mt-2">
        <div className="max-w-4xl mx-auto">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-56 md:h-[440px] object-cover rounded-2xl shadow-xl"
          />
        </div>
      </section>

      {/* Body */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <article className="max-w-3xl mx-auto">
            <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-8 md:mb-10 italic border-l-4 border-blue-500 pl-4 md:pl-6">
              {article.excerpt}
            </p>

            {article.content && article.content.map((block, idx) => (
              <div key={idx} className="mb-8 md:mb-10" data-testid={`blog-block-${idx}`}>
                <h2 className="text-xl md:text-3xl font-semibold text-gray-900 mb-3 md:mb-4">{block.heading}</h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed whitespace-pre-line">{block.body}</p>
              </div>
            ))}

            {/* Inline CTA */}
            <div className="mt-12 md:mt-16 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-blue-50 via-white to-emerald-50 border border-blue-100">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Curious what this looks like for your roof?</h3>
              <p className="text-sm md:text-base text-gray-600 mb-5">
                Get a free Radion Power consultation — system design, ROI, and PM Surya Ghar paperwork handled end-to-end.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/calculator">
                  <Button>Calculate My Savings <ArrowRight className="ml-2" size={16} /></Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline">Talk to an Expert</Button>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Related */}
      <section className="py-12 md:py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900">More from the blog</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {related.map((a) => (
                <Link key={a.id} to={`/blog/${a.id}`} className="block group">
                  <Card className="overflow-hidden h-full hover:shadow-xl transition-all">
                    <div className="relative h-44 md:h-56 overflow-hidden">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge className="absolute top-3 left-3">{a.category}</Badge>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="text-base md:text-lg font-semibold mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {a.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-3">{a.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogList = () => {
  const categories = ['All', 'Government Schemes', 'Pricing', 'Technical', 'Maintenance', 'Case Studies'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = React.useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) return;
    submitToSheets('newsletter', { email: newsletterEmail });
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  const filteredArticles = selectedCategory === 'All'
    ? blogArticles
    : blogArticles.filter((article) => article.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-12 md:py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">Blog & Resources</Badge>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-6">
              Solar Energy Insights
            </h1>
            <p className="text-base md:text-xl text-muted-foreground">
              Expert guides, latest news, and everything you need to know about solar energy in India.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 md:py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                data-testid={`blog-cat-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {filteredArticles.length > 0 && (
        <section className="py-10 md:py-12 bg-white">
          <div className="container mx-auto px-4">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-60 md:h-96 lg:h-auto">
                  <img
                    src={filteredArticles[0].image}
                    alt={filteredArticles[0].title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4">{filteredArticles[0].category}</Badge>
                </div>
                <CardContent className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
                  <Badge variant="outline" className="w-fit mb-3 md:mb-4">Featured Post</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">
                    {filteredArticles[0].title}
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg mb-4 md:mb-6">
                    {filteredArticles[0].excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mb-5 md:mb-6">
                    <div className="flex items-center gap-2"><Calendar size={14} />{formatDate(filteredArticles[0].date)}</div>
                    <div className="flex items-center gap-2"><User size={14} />{filteredArticles[0].author}</div>
                    {filteredArticles[0].readTime && (
                      <div className="flex items-center gap-2"><Clock size={14} />{filteredArticles[0].readTime}</div>
                    )}
                  </div>
                  <Link to={`/blog/${filteredArticles[0].id}`}>
                    <Button className="group" data-testid={`blog-read-${filteredArticles[0].id}`}>
                      Read Full Article
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          {filteredArticles.length > 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {filteredArticles.slice(1).map((article) => (
                <Link key={article.id} to={`/blog/${article.id}`} className="block group">
                  <Card className="overflow-hidden hover:shadow-xl transition-all h-full">
                    <div className="relative h-52 md:h-64 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <Badge className="absolute top-4 left-4">{article.category}</Badge>
                    </div>
                    <CardContent className="p-5 md:p-6">
                      <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-3 text-xs md:text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Calendar size={14} />{formatDate(article.date)}</span>
                        {article.readTime && <span className="flex items-center gap-1"><Clock size={14} />{article.readTime}</span>}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-16 md:py-20">
              <p className="text-base md:text-xl text-muted-foreground">No articles found in this category.</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {newsletterSubmitted ? (
              <div data-testid="newsletter-success" className="animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-white/15 text-white flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={36} strokeWidth={2.2} />
                </div>
                <h2 className="text-2xl md:text-4xl font-bold mb-2">You&apos;re subscribed!</h2>
                <p className="text-base md:text-lg opacity-90">
                  We&apos;ll drop into your inbox with fresh solar insights — no spam, ever.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-6">
                  Stay Updated
                </h2>
                <p className="text-base md:text-xl mb-6 md:mb-8 opacity-90">
                  Subscribe for the latest solar news, tips, and exclusive offers.
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                  data-testid="newsletter-form"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-6 py-3 rounded-md text-foreground"
                    data-testid="newsletter-email"
                  />
                  <Button type="submit" size="lg" variant="secondary" data-testid="newsletter-subscribe-btn">
                    Subscribe
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const Blog = () => {
  const { id } = useParams();
  if (id) {
    const article = blogArticles.find((a) => String(a.id) === String(id));
    if (!article) {
      return (
        <div className="container mx-auto px-4 py-24 text-center min-h-screen">
          <p className="text-xl text-gray-700 mb-6">Article not found.</p>
          <Link to="/blog" className="text-blue-600 underline">Browse all articles</Link>
        </div>
      );
    }
    return <BlogDetail article={article} />;
  }
  return <BlogList />;
};

export default Blog;
