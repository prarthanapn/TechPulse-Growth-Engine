import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

const OutputSection = ({ title, content }) => {
    const [copied, setCopied] = useState(false);

    if (!content) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-card border border-gray-800 rounded-lg overflow-hidden flex flex-col">
            <div className="bg-[#111] px-4 py-3 border-b border-gray-800 flex justify-between items-center">
                <h3 className="font-semibold text-gray-200">{title}</h3>
                <button
                    onClick={handleCopy}
                    className="text-gray-400 hover:text-accent flex items-center gap-1 text-sm bg-background/50 px-2 py-1 rounded"
                >
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>
            <div className="p-4 bg-card flex-grow overflow-auto max-h-96 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                {content}
            </div>
        </div>
    );
};

const ContentOutput = ({ data }) => {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold border-b border-gray-800 pb-2">Generation Results</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <OutputSection title="Strategy Brief" content={data.strategy_brief || data.strategyBrief} />
                <OutputSection title="LinkedIn Post" content={data.linkedin_post || data.linkedinPost} />
                <OutputSection title="X Thread" content={data.x_thread || data.xThread} />
                <OutputSection title="Article Intro" content={data.article_intro || data.articleIntro} />
            </div>

            <div className="grid grid-cols-1">
                <OutputSection title="Critique Trace" content={data.critique_trace || data.critiqueTrace} />
            </div>
        </div>
    );
};

export default ContentOutput;
