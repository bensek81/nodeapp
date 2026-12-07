136

Tue Oct 12 2021 11:50:11 GMT+0000 (temps universel coordonné)

 Deployer custom Options

use Symfony\ Component\ Console\ Input\ InputOption;
use Symfony\ Component\ Console\ Input\ InputArgument;
argument('stage', InputArgument::OPTIONAL, 'Run tasks only on this host or stage.');
option('tag', null, InputOption::VALUE_OPTIONAL, 'Tag to deploy.');
task('foo:bar', function() { // For arguments     $stage = null;     if (input()->hasArgument('stage')) {         $stage = input()->getArgument('stage');     }          // For option     $tag = null;     if (input()->hasOption('tag')) {         $tag = input()->getOption('tag');     } });

