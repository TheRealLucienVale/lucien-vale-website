/*
  Lucien Vale — poems.js
  Four-line stanza formatting.
  The eight remaining poems are listed by ID but left empty rather than
  populated with guessed or reconstructed wording.
*/

function makeQuatrains(text) {
  const lines = text
    .trim()
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);

  const stanzas = [];

  for (let i = 0; i < lines.length; i += 4) {
    const stanza = lines.slice(i, i + 4);

    // The reader requires exactly four lines per stanza.
    while (stanza.length < 4) stanza.push("");

    stanzas.push(stanza);
  }

  return stanzas;
}

window.poems = {
  "i-would-find-you": {
    title: "I Would Find You",
    category: "POETRY",
stanzas: makeQuatrains(`
If we met again as strangers..
somewhere neither of us had ever been,
under a sky that had never watched us,
with different names,
different stories,
different lives..
I think I would still find you.
Not because I’d remember your face.
Faces change.
Years change them.
Time softens some things
and steals others.
I might not remember your voice, either.
But I think I’d recognize
the quiet things.
The way your presence
changes the air around me.
The strange familiarity
of a laugh from across a room.
The feeling of knowing
someone I’ve never met.
Maybe I’d pass you once
and think nothing of it.
Maybe twice.
Maybe we’d become strangers
who never knew
we had once been everything
to each other.
But then you’d look at me..
just for a second..
and something buried
somewhere deeper than memory
would wake.
Not a thought.
Not a name.
A feeling.
Something ancient.
Something certain.
Something that would make my heart
pause long enough
to remember what my mind couldn’t.
And I think,
before I ever understood why,
some quiet piece of me
would whisper..
“There you are.”
And maybe I wouldn’t know
what it meant.
Maybe I’d spend years
trying to explain
why your eyes felt like somewhere
I’d already been.
Why your laugh sounded
like a memory I couldn’t place.
Why standing beside you
felt strangely like coming home
to a house I hadn’t seen
in years.
But I think I’d find you.
I think I always would.
Because some people
are remembered by the mind.
Some are remembered by the heart.
And some..
some are written so deeply
into the parts of us
that time, distance,
different lives,
different names,
and even goodbye
can’t teach us
how to forget them.
So if this life ever separates us
far enough
that we become strangers again,
I won’t be afraid.
Let the years change us.
Let the world rename us.
Let entire lifetimes
stand between us.
Let us become people
neither of us recognizes.
I’d still look for you.
Not with my eyes.
Not with memory.
I’d look with whatever part of me
loved you before I knew
what forever meant.
And when I finally found you..
when the world somehow
put you in front of me again..
I think I’d just smile.
Because somewhere beneath
all the years we’ve lived,
beneath everything we’ve lost,
beneath every version of ourselves
we became along the way,
there would still be
that one little piece of me
that never needed to ask
who you were.
It would already know.
It would simply whisper..
“There you are.”
`).map(stanza =>
  stanza.map(line =>
    line === "“There you are.”"
      ? { text: line, emphasis: "italic" }
      : line
  )
)
  
  },

  "to-the-woman-who-grounds-the-sky": {
    title: "To the Woman Who Grounds the Sky",
    category: "POETRY",
    
stanzas: makeQuatrains(`
I have walked through silence louder than storms,
waited in shadows where love never forms.
But then you..barefoot, untamed, divine..
stepped into my world, and made chaos align.

You’re not just a place I come to for rest,
you’re the breath in my lungs, the beat in my chest.
You called me your grass..and I swear it’s true..
‘Cause when you walk on me, I grow toward you.

You ground me, girl, without pulling me down,
you smile, and the moon forgets it should frown.
You kiss me like time has never been cruel,
like my name in your mouth makes forever a rule.

You’re the reason I rise when the morning won’t start,
the gravity pulse in the drum of my heart.
But no..not gravity, not stars, not sky..
You’re the earth where I land when I’m learning to fly.

I’ve touched your body, but it’s your soul that I crave,
I’ve watched you build peace in the midst of a wave.
You let me in..God, how rare, how brave..
and I swear on your heart, I know how to behave.

You saw through my silence, my unsure disguise,
and whispered me still with just one look in your eyes.
Even when busy, or lost in your grind,
you’ll stop just to kiss me, as if to remind..

That I’m home. I’m enough. I’m where you feel free.
And you? You are everything sacred to me.
Like this morning..I left without making a sound,
or so I believed as my feet kissed the ground.

But you texted, “You’d get kicked out of ninja school.”
And I laughed, feeling clumsy but caught in your rule.
I said, “If I knew you were up, I’d have stolen a kiss,”
and you answered, “Joke’s on you… can’t steal what I give.”

That one line hit deeper than sleep ever could..
‘Cause you love like a woman who’s sure that she should.
So no, I don’t write this for claps or a crowd,
I write ‘cause I’ve found where my soul speaks out loud.

You are softness and storm, you are warmth and flame,
and if love had a face, it would answer your name.
And if ever you wonder, if doubt ever seeps..
just read this, my love, and remember..it’s you who I keep.
`)

  },

  "wreckage-of-us": {
    title: "Wreckage of Us",
    category: "POETRY",
   
stanzas: makeQuatrains(`
I saw the crash before it came,
felt it whisper through my veins.
The road was cracked, the sky was torn,
but I was born to love the storm.

I never swerved, I never slowed,
never begged the brakes to hold.
I gripped the wheel like I held you..
too tight to stop, too lost to choose.

The warning signs were painted red,
but love was screaming in my head.
I pressed the gas, I closed my eyes,
if loving you meant my demise.

And now the wreckage tells our tale,
my body whole, my heart impaled.
I let go first.. but not of you,
I let go first so you’d hold too.

But silence wraps around my chest,
emptier now than death itself.
And if the crash still calls your name,
then let it pull you back my way.
`).map(stanza =>
  stanza.map(line =>
    line === "I let go first so you’d hold too." ||
    line === "then let it pull you back my way."
      ? { text: line, emphasis: "bold" }
      : line
  )
)

  },

  
"the-home-i-burned": {
  title: "The Home I Burned",
  category: "POETRY",
  stanzas: makeQuatrains(`
Losing you wasn’t just losing a lover.
It was losing the only place that ever felt like home.. and knowing, with a clarity that doesn’t let me sleep, that I’m the one who burned it down.
You were my best friend in the purest sense..
not just laughter and memories, but truth.
The kind that sees everything, and stays anyway.
And I didn’t protect that.
I let fear speak for me.
I let pressure twist me into someone careless,
someone dishonest, someone who chose short-term escape over long-term us.
I lied when I should’ve been honest.
I hid when I should’ve stood still and faced things.
I made decisions that chipped away at trust..
not all at once, but enough..
enough to break something that didn’t deserve to be broken.
And the hardest part is..
I knew what you were while I had you.
I knew you were rare.
I knew you were peace.
I knew you were the only future that ever felt certain.
And I still failed you.
That’s what stays with me.
Not just the loss.. but the weight of knowing it didn’t have to happen this way.
Because you didn’t leave something weak.
You walked away from something I weakened.
I don’t just miss your presence.
I miss the version of me that existed when I was doing right by you.
The one that didn’t have to carry this kind of regret in his chest.
Now everything is quieter in the worst way.
No warmth. No softness.
Just reflection..
and the echo of what I threw away.
You were never just someone I loved.
You were my alignment.
My peace.
My best friend.
And losing you,
is something I have to live with..
not as something that happened to me..
but as something I caused.
If I could rewrite anything in this life,
it wouldn’t be fate, or timing, or circumstance.
It would be me.
Because loving you was never the problem.
Failing you was.
`)
},


  
"shattered-in-the-storm": {
  title: "Shattered in the Storm",
  category: "POETRY",
  stanzas: makeQuatrains(`
I am the storm that tore you apart,
A tempest unleashed from a shattered heart.
The skies bleed with the wounds I made,
Each drop a promise that’s long decayed.
I carved my soul into the clouds,
Each thunderous roar, a scream unbowed.
You never saw it.. did you even feel?
The cracks in my skin that time couldn’t heal?
I’m the flood that chokes the earth,
Drowning the love, choking the worth.
I gave you my veins, but you couldn’t see,
You took my heart, but left it to bleed.
The lightning strikes where I used to stand,
But nothing’s left but blood on my hand.
You walked away, and I stayed behind,
But the storm didn’t fade; it tore my mind.
I begged the sky to take me too,
But it never did.. no, it stayed with you.
And the rain falls harder..deeper, colder,
I’m just a shadow getting bolder.
You think you’ve forgotten, you think you’ve moved,
But this storm inside me’s still the truth.
I’m the sky cracking open, the lightning’s burn,
I’m the ache in your chest, the twist, the turn.
You’ll hear me in the silence, feel me in the sound,
Even when you think you’ve buried me underground.
I’m the storm you can’t outrun, the ache you’ll regret,
I’m the ghost of your love, the wound you’ll never forget.
Because I bled for you.. bled without end,
And now you’re the one I’ll never bend.
You’ll feel it forever, you’ll feel me inside,
Like the storm you denied, the one you can’t hide.
The knife’s broken now\\.. shattered, undone,
But I am still bleeding, I am still the one.
So let the rain fall, let it bury the sky..
‘Cause when you think of me, girl,
I’m the reason you’ll cry.
`)
},


  "the-absence-that-still-breathes": {
    title: "The Absence That Still Breathes",
    category: "POETRY",
    stanzas: makeQuatrains(`
She didn’t leave in crashing waves,
No slamming doors, no fights to save.
No echoes screaming through the air,
Just empty space where love was there.

She didn’t run, she didn’t stay,
She simply turned and walked away.
Not looking back, not slowing stride,
Not once to see me by her side.

She says her path can’t make a place,
No time to stop, no room for grace.
As if love asks to stand so still,
As if I ever asked her will.

I never begged for her to stay,
Just hoped she’d glance along the way.
See me there.. step for step,
Not behind, not misled.

But maybe I was just a rest,
A fleeting stop, a passing guest.
She left her mark, then disappeared,
A touch still burned, a love still seared.

And maybe that is what cuts deep,
Not just my words, but what they keep.
That I loved her beyond the wise,
Beyond the warnings, beyond goodbyes.

And she felt it.. felt the weight,
Felt the truth she’ll hesitate
To name aloud, to claim as real,
Afraid to drown in all she’d feel.

So she walks, and I remain,
A love still pulsing through the pain.
A ghost that lingers in the air,
Unseen, unfelt.. yet always there.

For ghosts don’t haunt the ones who part,
They cling to those who hide their heart.
And though she’ll run, though time will test,
She’ll feel this love.. just like the rest.

Even in silence, even in space,
Even in names she won’t embrace.
For love like mine, it does not fade,
It waits, it breathes, it never strays.

Even when she does.
`)
  },

  "love-tides": {
    title: "Love Tides",
    category: "POETRY",
    stanzas: makeQuatrains(`
Love is not a fleeting breeze,
But the steady pull of ancient seas.
It moves in rhythms, calm and vast,
A melody that’s made to last.

With every wrinkle, every line,
Your hand in mine remains divine.
The beauty lies in time we’ve spun,
Two souls entwined, a work begun.

So let the tides both rise and fall,
We’ll stand together, through it all.
For love that’s rooted, deep and true,
Is made to last a lifetime through.
`)
  },

  "infinite-love": {
    title: "Infinite Love",
    category: "POETRY",
    stanzas: makeQuatrains(`
You’re an addiction I never wish to cure,
A fire in my veins, wild and pure.
Each thought of you floods my heart anew,
Overflowing with love, deep and true.

To face tomorrow without your light,
Would plunge me into eternal night.
So I vow to change, to grow, to strive,
To keep this love, to keep us alive.

For 23 years, your presence unknown,
A truth I regret, seeds left unsown.
I never dreamed love could feel this way,
A bond unbroken, come what may.

Each day I labor to cement this grace,
Yet marvel that love’s work leaves no trace.
For if the story ends, the pages close,
The greatest ache is what no one knows.

So I leave our fate to the stars above,
To write the last chapter of this boundless love.
`)
  },

  "im-not-sure-ive-been-at-all": {
    title: "I'm Not Sure I've Been at All",
    category: "POETRY",
    stanzas: makeQuatrains(`
If you asked me how I’ve been,
I’d probably lie the way I’ve learned to do,
with a practiced smile, a steady voice,
and just enough truth to sound convincing to you.
I’d say the days have carried on,
that I’ve been keeping busy,
that life has had its share of storms,
but nothing too severe, nothing too heavy.
I’d tell you I’ve been working,
that I’ve been finding ways to grow,
that I’ve been putting one foot forward,
even when I don’t know where to go.
And technically, I suppose,
not a single word would be untrue.
But there’s a world of difference
between what I’ve been doing
and what I’ve actually been going through.
Because somewhere in the aftermath
of everything we couldn’t save,
I became a man who learned to function
while slowly disappearing beneath the weight.
I haven’t fallen apart in public.
I haven’t given the world a reason to stare.
I’ve simply mastered the art of looking present
while being somewhere else entirely in there.
I’ve learned to bury an entire ocean
beneath the surface of a passing day,
to answer, “I’m good,” without hesitation,
while every honest answer rots away.
And God, I wish I could explain it.
It’s not always crying.
It’s not always pain.
Sometimes it’s waking up in the morning
and feeling absolutely nothing change.
It’s making coffee without tasting it.
It’s hearing laughter without feeling the sound.
It’s being surrounded by an entire world
and somehow never feeling found.
It’s having a thousand things to say
and nobody I’d know how to say them to.
It’s encountering something beautiful
and instinctively wishing I could share it with you.
It’s reaching the end of an ordinary day
and realizing I cannot remember
a single moment I actually felt alive.
And perhaps that’s the cruelest part:
Nothing about the world has stopped.
The clocks still move.
The seasons change.
The sun still rises in the same old spot.
November still arrives.
December will follow.
My birthday will come around again.
And everyone will expect me to celebrate
another year of being a man.
But how do you celebrate another year
when you can barely account for the last?
When the calendar insists you’ve been living
but your heart is still somewhere in the past?
These will be the first holidays
where your absence has a place at every table.
The first candles I’ll have to watch burn out
without the future I once thought was inevitable.
And I know the world won’t understand that.
To them, they’re just dates upon a page.
But I know what it means to reach a celebration
and feel like I’m mourning another age.
I’ve been keeping my head above water,
but nobody tells you what that costs.
How much of yourself you have to surrender
just to keep from feeling completely lost.
Sometimes I get tired.
Not sleepy. Not weary.
I mean tired in a way that makes the silence
sound louder than anything I could hear.
Tired of being resilient.
Tired of being strong.
Tired of having to convince myself
that eventually I’ll feel like I belong.
But somehow, I resurface.
I always seem to find a breath.
I pull myself back from the undertow
and pretend I haven’t just fought another battle
with a version of myself nobody has met.
And then there’s you.
Not always in some dramatic memory,
not always in a photograph or song.
Sometimes you’re simply the name
my mind reaches for when something feels wrong.
Sometimes I’m less than thirty minutes away,
and that distance becomes a universe.
A few miles of ordinary roads
between me and everything I cannot reverse.
I wonder what you’re doing.
Whether you’re laughing.
Whether your days have become easier to bear.
Whether the world has been gentler to you
than it has been to me out here.
And sometimes, I hate how much I wonder.
Not because I wish you anything but good,
but because I cannot seem to teach my heart
to stop looking for you where it once understood.
I don’t know what I’d do if I saw you.
I have imagined it more times than I should.
Would I smile? Would I break?
Would I finally say everything I never could?
Would I tell you that I miss you?
That some days the silence has teeth?
That I have learned to live around your absence
but never learned to make peace with its reach?
Or would I simply ask how you’ve been,
because even now, after everything,
some part of me still wants to know
whether life has been kind to you?
And if you asked me the same,
I don’t think I could answer.
Not honestly.
Because what does it mean to have been?
To have existed?
To have passed through time?
I’ve been waking.
I’ve been working.
I’ve been answering when people call.
I’ve been making plans for a future
that sometimes feels like it belongs to someone else entirely.
I’ve been showing up to places
while leaving pieces of myself somewhere behind.
I’ve been speaking in the present tense
with a heart that hasn’t caught up with time.
I’ve been carrying an absence
that has no shape, no weight, no name,
yet somehow manages to occupy
every room inside me just the same.
And I’ve tried to identify what’s missing.
I’ve turned the feeling over in my hands.
I’ve searched through every corner of myself
for something I might finally understand.
Is it you?
Is it us?
Is it the life I thought we’d have?
Is it the person I was when I still believed
that some things were too deeply rooted to ever pass?
Maybe it’s all of it.
Maybe it’s something even worse.
Maybe I don’t just miss the person I lost.
Maybe I miss the person I was
before I learned what losing her could cost.
Because I remember that man.
I remember how he dreamed.
How he spoke about tomorrow
like tomorrow was a place he’d surely reach.
I remember the things he wanted,
the things he planned to build,
the way he looked at life
before so many of its promises went unfulfilled.
I wonder if he’d recognize me now.
If he’d understand this hollow in my chest.
If he’d look at what I’ve become
and realize how hard I’ve tried to do my best.
And perhaps he’d tell me to keep going.
Perhaps he’d tell me I’ll be fine.
Perhaps he’d remind me that I’m still here,
that there’s still a future waiting somewhere down the line.
But I think I’d ask him one thing:
When did we become so good at surviving
that we forgot what living felt like?
When did getting through another day
become the closest thing to being alright?
Because if you ask me how I’ve been,
I can give you dates.
I can give you days.
I can tell you all the places I’ve been,
all the roads I’ve taken,
all the ways I’ve kept myself occupied along the way.
But I cannot tell you when I last felt whole.
I cannot tell you when the emptiness began to ease.
I cannot point to some forgotten morning
when my heart finally felt at peace.
And I won’t dress it up in pretty words.
I won’t pretend that I’ve been healing
just because I’ve learned to hide the bleeding.
So, how have I been?
I’ve been here.
At least, my body has.
I’ve been breathing,
but some days the air feels borrowed.
I’ve been moving,
but I cannot tell you where the time has gone.
I’ve been surviving,
but survival has become such a lonely thing
when all you ever wanted
was to feel like you were living.
And if you want the truth,
the unedited, unguarded,
utterly unremarkable truth…
I’m honestly not sure I’ve been at all.
I think I’ve just been passing through the days,
leaving footprints in a life
I haven’t quite figured out how to inhabit.
I think I’ve mistaken endurance for existence,
and the ability to keep going
for proof that I’m okay.
I think I’ve spent so long
trying not to drown in everything I’ve lost
that I’ve forgotten
what it feels like to stand on solid ground.
And I don’t know when that changes.
I don’t know when the holidays stop hurting.
I don’t know when your name becomes just a name.
I don’t know when I stop measuring distance
by how close I am to seeing your face.
I don’t know what I’d say if you asked me how I’ve been.
But I know what I wouldn’t say.
I wouldn’t say I’ve been fine.
Because fine is what you tell the world
when the truth is far too heavy to explain.
And the truth is…
I’ve kept going.
I’ve kept breathing.
I’ve kept finding my way back to the surface.
But somewhere along the way,
between the person I was
and the person I’ve been pretending to be,
I lost the feeling of actually being here.
And perhaps that’s the hardest thing
I’ve ever had to admit:
I haven’t stopped living because you left.
I’ve simply forgotten,
for longer than I’d like to confess,
what it feels like
to be alive.
`)
  },

  "2-40-am": {
    title: "2:40 A.M.",
    category: "POETRY",
    stanzas: [
      ["2:40 in the morning,", "awakened by a ghost;", "the kind that knows your history,", "the things that hurt the most."],
      ["I recognize this feeling.", "I’ve worn it once before.", "Funny how the heart remembers", "what the mind tries to ignore."],
      ["I played the same damn cards again,", "though I knew how they would fall;", "and wagered everything I had", "on the hand that held it all."],
      ["I knew the cost, I saw the signs,", "yet still I played along;", "and lost the only hand in life", "I never thought I’d lose at all."],
      ["Now the devil takes his place", "upon the shoulder where I lean,", "whispering all the things I fear,", "replaying all I’ve seen."],
      ["And there I sit, caught in between", "the silence and the sound,", "wondering if I dare reach out", "when no answer will be found."],
      ["Do I knock upon a closing door,", "or leave its memory be?", "Do I speak into the silence", "where her voice once answered me?"],
      ["What good is reaching for a hand", "that no longer reaches back?", "What good is searching for a home", "when home is what I lack?"],
      ["I know I cannot stay here,", "but leaving feels untrue;", "for how does one abandon", "the life that once felt like home?"],
      ["How do I teach my heart to leave", "what every part still grieves?", "And how am I supposed to find my way", "when every road I take"],
      ["leads back to what we couldn’t save?", {text:"I know I cannot stay.",emphasis:"bold"}, {text:"But God, I don’t know how to leave.",emphasis:"bold"}, "For the life I thought I’d live"],
      ["is the very life I grieve.", "", "", ""]
    ]
  },

  "a-cruel-kind-of-heaven": {
    title: "A Cruel Kind of Heaven",
    category: "POETRY",
    stanzas: makeQuatrains(`
I think the heavens have a wicked sense of humor,
a cruel and calculated art;
to spend eternity creating beauty,
then place it in a human heart.
They taught the stars to steal the night,
the moon to pull the restless sea;
they dressed the dawn in ribbons of gold,
then made the rose smell like a dream.
They painted oceans shades of blue,
gave every bloom its own perfume;
made beauty of the earth and sky,
and taught the darkest night to bloom.
And when they’d spent their finest colors,
when creation had no more to give,
they gathered every grand illusion
and gave it breath enough to live.
They gave it your eyes.
Your smile.
Your name.
Then left me here to play it tame,
to stand composed, to speak with grace,
and not let heaven show upon my face.
As though I could behold such wonder
and simply carry on my way;
as though the sun could rise before me
and I could call it just another day.
Forgive me,
but I was born of mortal things.
I know the weight of words and wonder,
the songs that silence sometimes sings.
I’ve searched the stars for something sacred,
read the heavens, line by line;
but every constellation pales
beside the one your eyes define.
And now I find, to my dismay,
that words, for all their art,
can give the universe a thousand names
but cannot name what you are.
So let the poets keep their verses,
let the great romantics have their say.
I’ve found the limit of their language
in the beauty you carry every day.
For I could spend a thousand lifetimes
making every word come true,
and still the world would never know
how little words can do
when they are asked to describe you.
`)
  },

  "in-another-lifetime": {
    title: "In Another Lifetime",
    category: "POETRY",
    stanzas: makeQuatrains(`
In another life, I hope I find you,
where love is not a thing we lose;
where I can give my heart completely
without it breaking just to choose.
I hope we have the quiet mornings,
the tangled sheets, the midnight blue;
the gentle weight of falling softly
as I fall asleep beside you.
I hope the nights are not so lonely,
nor silence all that keeps me warm;
but laughter spilling through the kitchen,
your dancing feet against the floor.
I hope there are no doors between us,
no miles for aching hearts to cross;
no loving you from distant places,
no learning how to live with loss.
I hope your kisses wake the morning,
and linger with me through the day;
one pressed upon my lips at sunrise,
another as the light gives way.
And when the earth completes its turning,
when seasons change and stars renew,
I hope that somewhere in that turning,
the world turns me around to you.
And if there is another lifetime,
if time is kind enough to bend,
I hope I get to love you freely,
and never have to lose you again.
`)
  }
};
