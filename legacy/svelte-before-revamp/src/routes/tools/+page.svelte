<script>
  import ReadinessTest from '#lib/components/ReadinessTest.svelte';
  import RiskChain from '#lib/components/RiskChain.svelte';
  import Checklists from '#lib/components/Checklists.svelte';
</script>

<svelte:head>
  <title>Tools | Atmavara Law Firm</title>
  <meta name="description" content="Readiness test, risk chain and checklists.">
  <meta property="og:title" content="Tools | Atmavara Law Firm">
  <meta property="og:description" content="Readiness test, risk chain and checklists.">
</svelte:head>

<section class="ph"><h1>Check your own position first</h1><p class="lead">Three tools you can use without contacting us. Your answers are not sent anywhere.</p></section>
<section class="band sit" id="situations">
<h2>What is on your desk today?</h2>
<p>Pick a situation and answer three questions. You will see which points to settle first. Your answers stay on this page.</p>
<ReadinessTest lang="en" />
</section>
<section class="band chain" id="chain">
<h2>Follow one problem through the contracts</h2>
<p>Choose what goes wrong, then compare handling it early with handling it late.</p>
<RiskChain lang="en" />
</section>
<section class="band lists" id="lists"><h2>Checklists to take into the meeting</h2><p>Tick what is done, then copy the list to your team. Ticks are kept only in this browser.</p><Checklists lang="en" /></section>
<section class="band dark end"><h2>Tell us what does not add up.</h2><p class="lead">The first consultation is free. A few lines are enough to start. Please hold confidential documents until we have checked for conflicts of interest.</p><div class="acts"><a class="btn" href="https://wa.me/6287885261625?text=Hello%20Atmavara%20Law%20Firm%2C%20I%20would%20like%20to%20book%20a%20free%20first%20consultation." target="_blank" rel="noopener">Free first consultation</a><a class="b2" href="/contact">All contact details</a></div></section>
