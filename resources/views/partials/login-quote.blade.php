{{--
    The login page's daily quote (SDD `login-daily-quote`, 2026-11-19).

    Receives `$quote` from the layout — the partial never reads the clock or the
    config itself, so both login pages resolve the day exactly once.

    The avatar is decorative (`alt=""` + `aria-hidden`): the attribution is the
    author's handwriting, shown by the signature partial named after the avatar.
    That SVG is decorative too, so the author's printed name stays in the
    accessible tree as visually hidden text — and is shown openly on any future
    quote that has no signature yet, so attribution is never lost.
--}}
@if ($quote)
    <figure class="login-quote">
        <blockquote>{{ $quote['quote'] }}</blockquote>
        <figcaption>
            {{-- The wrapper owns the hairline ring so the ink can fade to 60%
                 without fading the ring with it, and so the dark theme's
                 `invert` cannot recolour the ring. --}}
            <span class="login-quote-avatar">
                <img src="/images/quotes/{{ $quote['avatar'] }}" width="32" height="32" alt="" aria-hidden="true">
            </span>
            @php($signature = 'partials.login-quote-signatures.'.pathinfo($quote['avatar'], PATHINFO_FILENAME))
            @if (view()->exists($signature))
                <span class="sr-only">{{ $quote['author'] }}</span>
                @include($signature)
            @else
                <span>{{ $quote['author'] }}</span>
            @endif
        </figcaption>
    </figure>
@endif
