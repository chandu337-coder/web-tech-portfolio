import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { apiRequest } from '../services/api';

const ARTICLE_CATEGORIES = [
  'All',
  'General Wellness',
  'Nutrition',
  'Fitness',
  'Preventive Care',
  'Medicine Safety',
  'Healthy Lifestyle',
  "Women's Health",
  "Children's Health",
  'Elderly Care'
];

export function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const q = category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    apiRequest(`/articles${q}`)
      .then((d) => setArticles(d.articles || []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-7">
      <Breadcrumbs items={[{ label: 'PILLPOINT Health Guide' }]} />

      <div className="space-y-3">
        <h1 className="font-heading text-3xl font-extrabold text-slate-900">PILLPOINT Health Guide</h1>
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex items-start gap-2.5 text-xs text-sky-900">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-sky-700" />
          <span>
            <strong>Medical Disclaimer:</strong> Health information on PILLPOINT is for general educational purposes and does not replace advice from a qualified healthcare professional.
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {ARTICLE_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
              category === c ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-64 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.id}
              to={`/articles/${art.slug}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col group"
            >
              <img src={art.image_url} alt={art.title} className="w-full h-44 object-cover bg-slate-100" />
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11px] font-bold text-teal-700 mb-2">
                  <span>{art.category}</span>
                  <span className="text-slate-400 inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {art.read_time}</span>
                </div>
                <h2 className="font-heading font-bold text-slate-900 text-base group-hover:text-teal-700">{art.title}</h2>
                <p className="text-xs text-slate-600 mt-2 flex-1 line-clamp-3">{art.summary}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400">{art.published_at}</span>
                  <span className="font-bold text-teal-700 inline-flex items-center gap-1">Read More <ArrowRight className="w-3.5 h-3.5" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function ArticleDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/articles/${slug}`)
      .then((d) => setArticle(d.article))
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-12"><div className="skeleton h-80 rounded-3xl" /></div>;
  if (!article) return <div className="max-w-3xl mx-auto px-4 py-16 text-center"><h1 className="font-heading text-xl font-bold">Article not found</h1></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Breadcrumbs items={[{ label: 'Health Guide', to: '/articles' }, { label: article.category }]} />
      <article className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <img src={article.image_url} alt={article.title} className="w-full h-60 object-cover bg-slate-100" />
        <div className="p-6 sm:p-9 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-teal-700">
            <span className="px-2.5 py-1 rounded-full bg-teal-50">{article.category}</span>
            <span className="text-slate-500">{article.published_at}</span>
            <span className="text-slate-500">• {article.read_time}</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">{article.title}</h1>
          <p className="text-xs text-slate-500">By {article.author}</p>

          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
            Health information on PILLPOINT is for general educational purposes and does not replace advice from a qualified healthcare professional.
          </div>

          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {article.content}
          </div>

          <Link to="/articles" className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline pt-4">
            <ArrowLeft className="w-4 h-4" /> Back to PILLPOINT Health Guide
          </Link>
        </div>
      </article>
    </div>
  );
}
