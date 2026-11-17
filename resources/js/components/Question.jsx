import React from 'react';

const LETTERS = 'abcde';
const html = (__html) => ({ __html });

export default function Question({ q, choice, result, onPick, locked = false }) {
    const graded = !!result;
    const cls = 'q' + (graded ? (result.correct ? ' right' : ' wrong') : '');
    const hasImages = !!q.option_images;

    return (
        <article className={cls}>
            <div className="qh">
                <span className="num">{q.number}.</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                    <p className="stem" dangerouslySetInnerHTML={html(q.stem)} />
                    {q.image && (
                        <div className="fig">
                            <img src={q.image} alt={`Figure for question ${q.number}`} width={Math.round(q.image_width * 0.8)} />
                        </div>
                    )}
                    <div className={'opts' + (hasImages ? ' imgs' : '')}>
                        {q.options.map((opt, i) => {
                            let c = 'opt';
                            if (graded) {
                                if (i === result.answer || (i === result.alt_answer && i === choice)) c += ' ok';
                                else if (i === choice) c += ' no';
                            } else if (i === choice) c += ' sel';
                            return (
                                <button key={i} type="button" className={c} disabled={graded || locked} onClick={() => onPick(i)}>
                                    <span className="lt">{LETTERS[i]}</span>
                                    {hasImages ? (
                                        <span className="ib">
                                            <img src={q.option_images[i]} alt={`Choice ${LETTERS[i]}`} width={Math.round(q.option_image_widths[i] * 0.8)} />
                                        </span>
                                    ) : (
                                        <span className="tx" dangerouslySetInnerHTML={html(opt)} />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    {graded && (
                        <p className={'verdict ' + (result.correct ? 'r' : 'w')}>
                            {result.correct ? 'Correct' : `${choice === undefined || choice === null ? 'No answer.' : 'Not quite.'} The answer is ${LETTERS[result.answer]}.`}
                        </p>
                    )}
                    {graded && result.note && <p className="note">{result.note}</p>}
                </div>
            </div>
        </article>
    );
}
